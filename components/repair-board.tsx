"use client";

import { useState } from "react";
import { flushSync } from "react-dom";
import { repairs as initial, stages, type Repair, type Stage } from "@/lib/content";

const nextStage: Record<Stage, Stage> = { waiting: "stand", stand: "ready", ready: "ready" };

export function RepairBoard() {
  const [repairs, setRepairs] = useState(initial);
  const [status, setStatus] = useState("Try it: move a repair to the next step.");
  const changed = repairs !== initial;

  function update(next: Repair[], message: string) {
    const apply = () => { setRepairs(next); setStatus(message); };
    // Animate the tag between columns where the browser supports it.
    if (document.startViewTransition) document.startViewTransition(() => flushSync(apply));
    else apply();
  }

  function advance(repair: Repair) {
    const stage = nextStage[repair.stage];
    update(
      repairs.map((r) => (r.id === repair.id ? { ...r, stage } : r)),
      stage === "ready"
        ? `${repair.owner} gets a text: your bike is ready for pickup.`
        : `${repair.owner}'s bike is on the stand.`,
    );
  }

  return (
    <div className="mt-12 rounded-xl bg-fog p-3 text-ink md:mt-16 md:p-5">
      <div className="flex min-h-12 flex-wrap items-center justify-between gap-x-6 gap-y-1 px-2 pb-3">
        <p role="status" className="font-semibold">{status}</p>
        {changed && (
          <button type="button" onClick={() => update(initial, "Board reset.")} className="min-h-11 font-semibold text-frame-dark underline underline-offset-4">
            Reset board
          </button>
        )}
      </div>
      <div className="grid gap-3 md:grid-cols-3 md:gap-4">
        {stages.map((stage) => {
          const items = repairs.filter((r) => r.stage === stage.id);
          return (
            <section key={stage.id} aria-label={stage.name} className="rounded-lg bg-white p-3 md:min-h-[27rem]">
              <h2 className="flex justify-between px-1 pb-3 text-base tracking-normal">
                {stage.name}
                <span className="text-steel tabular-nums">{items.length}</span>
              </h2>
              <ul className="grid gap-3">
                {items.map((r) => (
                  <li key={r.id} style={{ viewTransitionName: `repair-${r.id}` }}>
                    <Tag repair={r} action={stage.action} onAdvance={() => advance(r)} />
                  </li>
                ))}
              </ul>
              {items.length === 0 && <p className="px-1 py-4 text-steel">No bikes here right now.</p>}
            </section>
          );
        })}
      </div>
    </div>
  );
}

function Tag({ repair, action, onAdvance }: { repair: Repair; action?: string; onAdvance: () => void }) {
  const ready = repair.stage === "ready";
  return (
    // The clipped corners and punched hole make each repair read as a workshop hang tag.
    <article
      className={`relative py-4 pr-4 pl-11 [clip-path:polygon(1.1rem_0,100%_0,100%_100%,1.1rem_100%,0_calc(100%_-_1.1rem),0_1.1rem)] ${ready ? "bg-ready text-white" : "bg-tag"}`}
    >
      <span aria-hidden="true" className="absolute top-1/2 left-4 size-3.5 -translate-y-1/2 rounded-full bg-white" />
      <div className="flex justify-between gap-3 text-sm font-medium">
        <span>{repair.owner}</span>
        <span className="tabular-nums">No. {repair.id}</span>
      </div>
      <h3 className="mt-1 text-lg leading-snug font-bold">{repair.job}</h3>
      <p className="text-sm">{repair.bike}</p>
      <p className="mt-2 text-sm font-medium">{ready ? "Customer told" : `Due ${repair.due.replace("Today", "today")}`}</p>
      {action && (
        <button
          type="button"
          onClick={onAdvance}
          aria-label={`${action}: ${repair.owner}'s ${repair.bike}`}
          className="mt-3 min-h-11 w-full rounded-md bg-ink px-3 font-semibold text-white hover:bg-frame-dark"
        >
          {action}
        </button>
      )}
    </article>
  );
}
