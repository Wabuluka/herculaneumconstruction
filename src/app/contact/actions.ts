"use server";

import { site } from "@/content/site";

export type ContactState = {
  status: "idle" | "success" | "error";
  message?: string;
  errors?: Partial<Record<"name" | "email" | "phone" | "message", string>>;
  values?: Record<string, string>;
};

const SERVICES = new Set([
  "Building Construction",
  "Civil Engineering",
  "Water & Sewerage",
  "Project Management",
  "Construction Materials",
  "Something else",
]);

/**
 * Sends the enquiry via Resend (https://resend.com) when RESEND_API_KEY is set.
 * Env vars:
 *   RESEND_API_KEY   – required to actually send
 *   CONTACT_TO       – inbox to deliver to (defaults to the company email)
 *   CONTACT_FROM     – verified sender, e.g. "Herculaneum Website <web@herculaneum.co.ug>"
 */
export async function sendEnquiry(_prev: ContactState, formData: FormData): Promise<ContactState> {
  const get = (k: string) => String(formData.get(k) ?? "").trim();
  const values = {
    name: get("name"),
    email: get("email"),
    phone: get("phone"),
    service: get("service"),
    message: get("message"),
  };

  // Honeypot: bots fill hidden fields.
  if (get("company_website")) return { status: "success", message: "Thanks! We’ll be in touch." };

  const errors: ContactState["errors"] = {};
  if (values.name.length < 2) errors.name = "Please tell us your name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) errors.email = "Please enter a valid email address.";
  if (values.phone && !/^[+\d][\d\s()-]{6,}$/.test(values.phone)) errors.phone = "That phone number doesn’t look right.";
  if (values.message.length < 10) errors.message = "Tell us a little more about your project (10+ characters).";
  if (values.name.length > 200 || values.message.length > 5000) errors.message = "That message is too long.";
  if (Object.keys(errors).length) return { status: "error", errors, values, message: "Please fix the highlighted fields." };

  const service = SERVICES.has(values.service) ? values.service : "Not specified";
  const apiKey = process.env.RESEND_API_KEY;

  if (!apiKey) {
    console.warn("[contact] RESEND_API_KEY not set – enquiry not emailed:", { ...values, service });
    return {
      status: "error",
      values,
      message: `Our online form isn’t connected yet. Please email ${site.contact.email} or call ${site.contact.phones[0]}.`,
    };
  }

  const text = [
    `Name: ${values.name}`,
    `Email: ${values.email}`,
    `Phone: ${values.phone || "-"}`,
    `Service: ${service}`,
    "",
    values.message,
  ].join("\n");

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: process.env.CONTACT_FROM ?? "Herculaneum Website <onboarding@resend.dev>",
        to: [process.env.CONTACT_TO ?? site.contact.email],
        reply_to: values.email,
        subject: `New enquiry: ${service} – ${values.name}`,
        text,
      }),
    });
    if (!res.ok) throw new Error(`Resend responded ${res.status}`);
  } catch (err) {
    console.error("[contact] send failed", err);
    return {
      status: "error",
      values,
      message: `Something went wrong sending your message. Please email ${site.contact.email} instead.`,
    };
  }

  return { status: "success", message: "Thanks! Your enquiry is on its way. We’ll get back to you shortly." };
}
