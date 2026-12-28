import { faqs } from "@/lib/content";

export function Faq() {
  return (
    <section id="faq" className="wrap grid gap-8 py-20 md:grid-cols-[1fr_1.6fr] md:gap-16 md:py-28">
      <h2 className="text-[clamp(2rem,4.2vw,3.25rem)] leading-[1.05]">Before you switch</h2>
      <div>
        {faqs.map((f) => (
          <details key={f.q} className="group border-b border-line first:border-t">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-xl font-semibold [&::-webkit-details-marker]:hidden">
              {f.q}
              <svg viewBox="0 0 20 20" className="size-5 shrink-0 transition-transform group-open:rotate-45 motion-reduce:transition-none" stroke="currentColor" strokeWidth="2.4" aria-hidden="true"><path d="M10 3v14M3 10h14" /></svg>
            </summary>
            <p className="max-w-[60ch] pb-6 text-lg leading-relaxed text-steel">{f.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
