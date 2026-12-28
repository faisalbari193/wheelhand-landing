"use client";

import { useRef, useState } from "react";

type Errors = { shop?: string; email?: string };

export function ContactForm() {
  const [errors, setErrors] = useState<Errors>({});
  const [done, setDone] = useState(false);
  const form = useRef<HTMLFormElement>(null);

  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const next: Errors = {};
    if (!String(data.get("shop")).trim()) next.shop = "Enter your shop's name.";
    if (!/^\S+@\S+\.\S+$/.test(String(data.get("email")))) next.email = "Enter an email address like name@shop.com.";
    setErrors(next);
    const first = Object.keys(next)[0];
    if (first) form.current?.querySelector<HTMLInputElement>(`[name=${first}]`)?.focus();
    else setDone(true); // Demo only: connect an API route or form service here.
  }

  return (
    <section id="contact" className="bg-tag py-20 md:py-28">
      <div className="wrap grid gap-10 md:grid-cols-2 md:gap-20">
        <div>
          <h2 className="text-[clamp(2rem,4.2vw,3.25rem)] leading-[1.05]">See it with your own repairs</h2>
          <p className="mt-5 max-w-[44ch] text-lg leading-relaxed">Tell us about your shop. We&apos;ll set up a board with a few of your real jobs and walk you through it in 20 minutes.</p>
        </div>
        {done ? (
          <p role="status" className="self-center text-xl font-semibold">The form works. This is a demonstration site, so nothing was sent.</p>
        ) : (
          <form ref={form} noValidate onSubmit={submit} className="grid gap-5">
            <Field name="shop" label="Shop name" autoComplete="organization" error={errors.shop} />
            <Field name="email" label="Email" type="email" autoComplete="email" error={errors.email} />
            <button type="submit" className="rounded-md bg-ink px-6 py-4 text-lg font-bold text-white hover:bg-frame-dark">Book a demo</button>
          </form>
        )}
      </div>
    </section>
  );
}

function Field({ name, label, error, ...input }: { name: string; label: string; error?: string } & React.ComponentProps<"input">) {
  return (
    <div>
      <label htmlFor={name} className="font-semibold">{label}</label>
      <input
        id={name} name={name} required aria-invalid={!!error} aria-describedby={error ? `${name}-error` : undefined}
        className="mt-1.5 block h-13 w-full rounded-md border-2 border-ink bg-white px-4 text-lg aria-invalid:border-alert"
        {...input}
      />
      {error && <p id={`${name}-error`} className="mt-1.5 font-semibold text-alert">{error}</p>}
    </div>
  );
}
