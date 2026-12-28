import { RepairBoard } from "./repair-board";

export function Hero() {
  return (
    <section id="top" className="bg-frame text-white">
      <div className="wrap pt-14 pb-16 md:pt-20 md:pb-24">
        <div className="grid items-end gap-6 md:grid-cols-[1.6fr_1fr] md:gap-12">
          <h1 className="text-[clamp(2.5rem,6.4vw,5rem)] leading-[0.98]">Know where every bike is</h1>
          <div>
            <p className="max-w-[42ch] text-lg leading-relaxed">
              Wheelhand replaces the paper tags in your workshop with one shared board. Move a repair along and the customer hears about it.
            </p>
            <a href="#contact" className="mt-6 inline-block rounded-md bg-tag px-6 py-3.5 font-bold text-ink hover:bg-white focus-visible:outline-white">Book a demo</a>
          </div>
        </div>
        <RepairBoard />
      </div>
    </section>
  );
}
