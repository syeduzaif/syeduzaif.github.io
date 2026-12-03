import { Fragment } from "react";
import type { FlowStep } from "@/lib/types";

/**
 * A technical flow on an inset panel — ordered steps joined by plain arrows.
 * Semantic ordered list (screen-reader friendly); arrows are decorative.
 * Left→right on desktop, top→bottom on mobile. No client JS.
 */
export function ArchitectureDiagram({
  title,
  steps,
  note,
}: {
  title?: string;
  steps: FlowStep[];
  note?: string;
}) {
  return (
    <figure className="bg-paper-soft p-5 md:p-7">
      {title && (
        <figcaption className="mb-5 font-mono text-[0.62rem] font-semibold tracking-[0.16em] text-ink uppercase">
          {title}
        </figcaption>
      )}
      <ol className="flex flex-col gap-2 md:flex-row md:flex-wrap md:items-stretch">
        {steps.map((step, i) => (
          <Fragment key={step.label}>
            <li
              className={
                i === 0
                  ? "flex flex-1 flex-col border border-ink bg-night px-4 py-3 md:min-w-[8.5rem]"
                  : "flex flex-1 flex-col border border-ink/20 bg-paper px-4 py-3 md:min-w-[8.5rem]"
              }
            >
              <span
                className={
                  i === 0
                    ? "text-sm font-medium text-on-night"
                    : "text-sm font-medium text-ink"
                }
              >
                {step.label}
              </span>
              {step.detail && (
                <span
                  className={
                    i === 0
                      ? "mt-1 font-mono text-[0.68rem] leading-snug text-on-night-2"
                      : "mt-1 font-mono text-[0.68rem] leading-snug text-grey"
                  }
                >
                  {step.detail}
                </span>
              )}
            </li>
            {i < steps.length - 1 && (
              <span
                aria-hidden
                className="self-center font-mono text-sm text-grey"
              >
                <span className="md:hidden">↓</span>
                <span className="hidden md:inline">→</span>
              </span>
            )}
          </Fragment>
        ))}
      </ol>
      {note && (
        <p className="mt-5 border-l-[3px] border-(--accent) pl-4 text-sm text-grey">
          {note}
        </p>
      )}
    </figure>
  );
}
