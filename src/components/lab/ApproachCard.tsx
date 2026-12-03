import type { ProjectOption } from "@/lib/types";
import { workCopy } from "@/data/workCopy";
import { cn } from "@/lib/utils";

/** Marker + label colour per verdict. Filled = chosen, hollow = the rest. */
const verdictStyle: Record<
  ProjectOption["verdict"],
  { marker: string; text: string }
> = {
  chosen: { marker: "bg-green-deep", text: "text-green-deep" },
  rejected: { marker: "border border-grey", text: "text-grey" },
  exploring: { marker: "border border-orange-deep", text: "text-orange-deep" },
};

/** An approach that was weighed — rejected ideas shown, not hidden. */
export function ApproachCard({ option }: { option: ProjectOption }) {
  const v = verdictStyle[option.verdict];
  return (
    <div className="bg-paper-soft p-5">
      <p
        className={cn(
          "flex items-center gap-2 font-mono text-[0.6rem] font-medium tracking-[0.16em] uppercase",
          v.text,
        )}
      >
        <span aria-hidden className={cn("size-2", v.marker)} />
        {workCopy.verdict[option.verdict]}
      </p>
      <p
        className={cn(
          "mt-3 leading-snug font-medium text-ink",
          option.verdict === "rejected" && "line-through decoration-ink/40",
        )}
      >
        {option.approach}
      </p>
      {option.note && (
        <p className="mt-2 text-[0.9rem] leading-snug text-grey">
          {option.note}
        </p>
      )}
    </div>
  );
}
