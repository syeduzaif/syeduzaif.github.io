import type { Decision } from "@/lib/types";
import { workCopy } from "@/data/workCopy";

function Row({ k, children }: { k: string; children: React.ReactNode }) {
  return (
    <div className="grid grid-cols-[5.5rem_1fr] gap-4 border-b border-rule py-3">
      <dt className="pt-0.5 font-mono text-[0.6rem] font-medium tracking-[0.14em] text-grey uppercase">
        {k}
      </dt>
      <dd className="text-[0.92rem] leading-snug text-grey">{children}</dd>
    </div>
  );
}

/**
 * A decision as a spec record — the call, why, what was rejected, the
 * trade-off, and the outcome — under a heavy rule, rows split by hairlines.
 */
export function DecisionRecord({
  n,
  decision,
}: {
  n: string;
  decision: Decision;
}) {
  const copy = workCopy.decision;
  return (
    <article className="border-t-2 border-ink pt-4">
      <p className="font-mono text-[0.62rem] font-semibold tracking-[0.16em] text-(--accent-ink) uppercase">
        {copy.label} {n}
      </p>
      <p className="mt-3 font-display text-[1.3rem] leading-snug font-semibold tracking-tight text-ink">
        {decision.decision}
      </p>
      <dl className="mt-5 border-t border-rule">
        {decision.why && <Row k={copy.why}>{decision.why}</Row>}
        {decision.rejected && <Row k={copy.rejected}>{decision.rejected}</Row>}
        <Row k={copy.tradeoff}>{decision.tradeoff}</Row>
        {decision.outcome && <Row k={copy.outcome}>{decision.outcome}</Row>}
      </dl>
    </article>
  );
}
