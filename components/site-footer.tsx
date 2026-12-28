import { Logo } from "./site-header";

export function SiteFooter() {
  return (
    <footer className="bg-ink py-12 text-white">
      <div className="wrap flex flex-wrap items-start justify-between gap-6">
        <Logo />
        <p className="max-w-[56ch] leading-relaxed">
          Demonstration project by Faisal. Wheelhand is a fictional product, and the people, prices and repairs shown are examples.
        </p>
      </div>
    </footer>
  );
}
