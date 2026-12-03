import { Plus } from "lucide-react";

/** Accessible FAQ accordion using native <details>; content is in the HTML for search engines. */
export function Faq({ items }: { items: readonly { q: string; a: string }[] }) {
  return (
    <div className="divide-navy-900/10 border-navy-900/10 divide-y border-y">
      {items.map((f, i) => (
        <details key={f.q} className="group py-5" open={i === 0}>
          <summary className="flex cursor-pointer list-none items-start justify-between gap-6 text-lg font-semibold [&::-webkit-details-marker]:hidden">
            <h3 className="font-display text-xl">{f.q}</h3>
            <span className="bg-caution-400 text-navy-900 grid size-9 shrink-0 place-items-center rounded-full transition-transform duration-300 group-open:rotate-45">
              <Plus className="size-5" aria-hidden />
            </span>
          </summary>
          <p className="text-navy-900/70 mt-3 max-w-3xl text-lg leading-relaxed">{f.a}</p>
        </details>
      ))}
    </div>
  );
}
