import Image from "next/image";

export interface TrioApp {
  src: string;
  alt: string;
  label: string;
}

/**
 * The three-app poster: Student, Teacher, and the attendance flow as three
 * flat, labelled plates on one baseline. Used as the SimpliEd cover on the
 * homepage and the case-study header.
 */
export function AppTrio({
  apps,
  note,
  priority,
  className,
}: {
  apps: TrioApp[];
  /** Honest note under the trio (e.g. demo-data disclosure). */
  note?: string;
  priority?: boolean;
  className?: string;
}) {
  return (
    <div className={className}>
      <div className="grid grid-cols-3 gap-2.5 sm:gap-4">
        {apps.slice(0, 3).map((app) => (
          <figure key={app.src} className="flex flex-col">
            <figcaption className="mb-2 border-t border-ink pt-2 font-mono text-[0.6rem] tracking-[0.14em] text-grey uppercase">
              {app.label}
            </figcaption>
            <div className="relative mt-auto aspect-[9/19] w-full overflow-hidden border border-rule bg-paper-soft">
              <Image
                src={app.src}
                alt={app.alt}
                fill
                sizes="(max-width:768px) 30vw, 220px"
                priority={priority}
                className="object-cover"
              />
            </div>
          </figure>
        ))}
      </div>
      {note && (
        <p className="mt-4 font-mono text-[0.65rem] leading-relaxed tracking-[0.06em] text-grey">
          {note}
        </p>
      )}
    </div>
  );
}
