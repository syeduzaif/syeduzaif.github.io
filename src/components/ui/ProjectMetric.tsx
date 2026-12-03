import type { Metric } from "@/lib/types";

/**
 * Result metrics as a spec strip — the same heavy-rule, hairline-column
 * table the homepage evidence strip uses.
 */
export function ProjectMetric({ metrics }: { metrics: Metric[] }) {
  return (
    <dl className="grid border-t-2 border-ink sm:grid-cols-2 lg:grid-cols-4">
      {metrics.map((m) => (
        <div
          key={m.label}
          className="flex flex-col-reverse justify-end border-b border-rule py-6 pr-6 lg:border-r lg:pl-6 lg:first:pl-0 lg:last:border-r-0"
        >
          <dt className="mt-3 font-mono text-[0.62rem] font-medium tracking-[0.14em] text-grey uppercase">
            {m.label}
          </dt>
          <dd className="font-display text-[1.75rem] leading-none font-semibold tracking-tight text-ink">
            {m.value}
          </dd>
        </div>
      ))}
    </dl>
  );
}
