"use client";

import { useState } from "react";
import { plans } from "@/lib/content";

export function Pricing() {
  const [yearly, setYearly] = useState(false);

  return (
    <section id="pricing" className="bg-fog py-20 md:py-28">
      <div className="wrap">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <h2 className="text-[clamp(2rem,4.2vw,3.25rem)] leading-[1.05]">Priced by the size of your shop</h2>
          <fieldset className="flex rounded-md border border-line bg-white p-1">
            <legend className="sr-only">Billing period</legend>
            {[false, true].map((value) => (
              <label key={String(value)} className="cursor-pointer rounded px-4 py-2.5 font-semibold has-checked:bg-ink has-checked:text-white has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-frame">
                <input type="radio" name="billing" className="sr-only" checked={yearly === value} onChange={() => setYearly(value)} />
                {value ? "Yearly, 2 months free" : "Monthly"}
              </label>
            ))}
          </fieldset>
        </div>
        <div className="mt-10 grid overflow-hidden rounded-xl bg-white md:grid-cols-2">
          {plans.map((plan) => (
            <article key={plan.name} className="flex flex-col border-line p-7 not-first:border-t md:p-10 md:not-first:border-t-0 md:not-first:border-l">
              <h3 className="text-2xl font-bold">{plan.name}</h3>
              <p className="mt-1 text-lg text-steel">{plan.summary}</p>
              <p className="mt-6 flex items-baseline gap-2">
                <span className="text-6xl font-bold tracking-tight tabular-nums">${yearly ? plan.monthly * 10 : plan.monthly}</span>
                <span className="text-steel">per {yearly ? "year" : "month"}</span>
              </p>
              <ul className="my-8 grid gap-2.5 text-lg">
                {plan.features.map((f) => (
                  <li key={f} className="flex gap-3">
                    <svg viewBox="0 0 20 20" className="mt-1 size-5 shrink-0 text-ready" fill="none" stroke="currentColor" strokeWidth="2.6" aria-hidden="true"><path d="m4 10.5 4 4 8-9" /></svg>
                    {f}
                  </li>
                ))}
              </ul>
              <a href="#contact" aria-label={`Book a demo of ${plan.name}`} className="mt-auto rounded-md bg-ink px-6 py-3.5 text-center font-bold text-white hover:bg-frame-dark">Book a demo</a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
