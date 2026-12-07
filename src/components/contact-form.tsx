"use client";

import { useActionState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { CheckCircle2, Loader2, Send, TriangleAlert } from "lucide-react";
import clsx from "clsx";
import { sendEnquiry, type ContactState } from "@/app/contact/actions";

const initial: ContactState = { status: "idle" };
const serviceOptions = [
  "Building Construction",
  "Civil Engineering",
  "Water & Sewerage",
  "Project Management",
  "Construction Materials",
];

export function ContactForm() {
  const [state, action, pending] = useActionState(sendEnquiry, initial);
  const v = state.values ?? {};

  if (state.status === "success") {
    return (
      <motion.div
        initial={{ scale: 0.9, opacity: 0, rotate: -2 }}
        animate={{ scale: 1, opacity: 1, rotate: 0 }}
        className="bg-gold-400 text-navy-900 rounded-4xl p-10 text-center"
        role="status"
      >
        <CheckCircle2 className="mx-auto size-14" aria-hidden />
        <p className="font-display mt-4 text-3xl font-bold">Message received!</p>
        <p className="mt-2">{state.message}</p>
      </motion.div>
    );
  }

  return (
    <form action={action} noValidate className="space-y-5">
      {/* honeypot */}
      <div aria-hidden className="absolute -left-[9999px]">
        <label>
          Leave this empty
          <input type="text" name="company_website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Your name" name="name" autoComplete="name" required defaultValue={v.name} error={state.errors?.name} />
        <Field label="Email" name="email" type="email" autoComplete="email" required defaultValue={v.email} error={state.errors?.email} />
        <Field label="Phone (optional)" name="phone" type="tel" autoComplete="tel" defaultValue={v.phone} error={state.errors?.phone} />
        <div>
          <label htmlFor="service" className="text-navy-900/70 mb-2 block text-sm font-semibold">
            What do you need?
          </label>
          <select
            id="service"
            name="service"
            defaultValue={v.service ?? ""}
            className="border-navy-900/15 focus:border-gold-600 h-13 w-full rounded-2xl border-2 bg-white px-4 outline-none"
          >
            <option value="" disabled>
              Choose a service…
            </option>
            {serviceOptions.map((s) => (
              <option key={s}>{s}</option>
            ))}
            <option>Something else</option>
          </select>
        </div>
      </div>

      <Field
        label="Tell us about your project"
        name="message"
        textarea
        required
        defaultValue={v.message}
        error={state.errors?.message}
        placeholder="Location, size, timeline, anything that helps…"
      />

      <AnimatePresence>
        {state.status === "error" && state.message && (
          <motion.p
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            role="alert"
            className="bg-gold-400/15 text-navy-900 flex items-start gap-3 rounded-2xl p-4 text-sm font-medium"
          >
            <TriangleAlert className="text-gold-600 size-5 shrink-0" aria-hidden />
            {state.message}
          </motion.p>
        )}
      </AnimatePresence>

      <button
        type="submit"
        disabled={pending}
        className="bg-gold-400 text-navy-900 hover:bg-navy-900 hover:text-white group inline-flex w-full items-center justify-center gap-2 rounded-full px-8 py-4 font-semibold transition-all hover:-translate-y-0.5 disabled:opacity-70 sm:w-auto"
      >
        {pending ? (
          <>
            <Loader2 className="size-5 animate-spin" aria-hidden /> Sending…
          </>
        ) : (
          <>
            Send enquiry
            <Send className="size-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" aria-hidden />
          </>
        )}
      </button>
    </form>
  );
}

function Field({
  label,
  name,
  error,
  textarea,
  ...rest
}: {
  label: string;
  name: string;
  error?: string;
  textarea?: boolean;
  type?: string;
  required?: boolean;
  autoComplete?: string;
  defaultValue?: string;
  placeholder?: string;
}) {
  const cls = clsx(
    "w-full rounded-2xl border-2 bg-white px-4 outline-none transition-colors placeholder:text-navy-900/35",
    error ? "border-gold-600" : "border-navy-900/15 focus:border-gold-600",
  );
  const describedBy = error ? `${name}-error` : undefined;
  return (
    <div>
      <label htmlFor={name} className="text-navy-900/70 mb-2 block text-sm font-semibold">
        {label}
      </label>
      {textarea ? (
        <textarea id={name} name={name} rows={6} aria-invalid={!!error} aria-describedby={describedBy} className={clsx(cls, "py-3")} {...rest} />
      ) : (
        <input id={name} name={name} aria-invalid={!!error} aria-describedby={describedBy} className={clsx(cls, "h-13")} {...rest} />
      )}
      {error && (
        <p id={`${name}-error`} className="text-gold-600 mt-1.5 text-sm font-medium">
          {error}
        </p>
      )}
    </div>
  );
}
