const messages = [
  { time: "9:12 am", text: "Hi Priya, we have your blue touring bike. Expected ready: today at 4 pm." },
  { time: "1:40 pm", text: "Your cassette is worn too. Replacing it adds $38. Reply YES to approve." },
  { time: "1:43 pm", text: "YES", mine: true },
  { time: "3:26 pm", text: "Your bike is ready. We're open until 6 pm." },
];

const points = [
  { title: "Fewer calls to the counter", text: "Customers get an update when the repair moves, so they don't need to ring and ask." },
  { title: "Extra work approved in writing", text: "Send the price, get a yes, and the reply stays on the repair." },
  { title: "Your shop's name on every message", text: "Texts come from your shop. Edit the wording once and it applies to every repair." },
];

export function CustomerView() {
  return (
    <section id="customers" className="wrap grid gap-12 py-20 md:grid-cols-[1fr_1.15fr] md:gap-20 md:py-28">
      <ol aria-label="Example messages between a shop and a customer" className="order-2 grid content-start gap-4 md:order-1">
        {messages.map((m) => (
          <li key={m.time} className={`max-w-[85%] ${m.mine ? "justify-self-end text-right" : ""}`}>
            <p className={`inline-block px-4 py-3 text-left text-lg leading-snug ${m.mine ? "rounded-[1.25rem_1.25rem_0.25rem_1.25rem] bg-frame text-white" : "rounded-[1.25rem_1.25rem_1.25rem_0.25rem] bg-fog"}`}>{m.text}</p>
            <p className="mt-1 px-1 text-sm text-steel">{m.time}</p>
          </li>
        ))}
      </ol>
      <div className="order-1 md:order-2">
        <h2 className="text-[clamp(2rem,4.2vw,3.25rem)] leading-[1.05]">Customers stop calling to ask if it&apos;s done</h2>
        <dl className="mt-10 grid gap-7">
          {points.map((p) => (
            <div key={p.title}>
              <dt className="text-xl font-bold">{p.title}</dt>
              <dd className="mt-1 max-w-[52ch] text-lg leading-relaxed text-steel">{p.text}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
