import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { caseStudies, featuredSlugs, type CaseStudy } from "@/data/caseStudies";
import { workCopy } from "@/data/workCopy";
import { routeMetadata } from "@/lib/seo";
import { accentVars } from "@/lib/accents";
import { Container } from "@/components/ui/Container";
import { DecisionRecord } from "@/components/lab/DecisionRecord";
import { ApproachCard } from "@/components/lab/ApproachCard";
import { MediaFrame } from "@/components/media/MediaFrame";
import { AppTrio } from "@/components/lab/AppTrio";
import { ResponsibilityMatrix } from "@/components/ui/ResponsibilityMatrix";
import { ArchitectureDiagram } from "@/components/ui/ArchitectureDiagram";
import { ProjectMetric } from "@/components/ui/ProjectMetric";
import { ContentPlaceholder } from "@/components/ui/ContentPlaceholder";
import { Contact } from "@/components/sections/Contact";
import { ExperimentBar } from "@/components/sections/FeaturedWork";

export const dynamicParams = false;

export function generateStaticParams() {
  return featuredSlugs.map((slug) => ({ slug }));
}

type Params = { params: Promise<{ slug: string }> };

function getCaseStudy(slug: string): CaseStudy | undefined {
  return caseStudies[slug as CaseStudy["slug"]];
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const cs = getCaseStudy(slug);
  if (!cs) return {};
  return routeMetadata({
    title: cs.title,
    description: cs.summary,
    path: `/work/${slug}/`,
  });
}

const copy = workCopy.study;

const MONO_LABEL =
  "font-mono text-[0.62rem] font-medium tracking-[0.16em] text-grey uppercase";

const LINK_BTN =
  "inline-flex items-center gap-1.5 border border-ink px-4 py-2.5 font-mono text-[0.62rem] tracking-[0.14em] text-ink uppercase transition-colors hover:bg-ink hover:text-paper";

/** A chapter: heavy rule, mono index, display heading, then content. */
function Chapter({
  id,
  n,
  title,
  wide,
  children,
}: {
  id: string;
  n: string;
  title: string;
  wide?: boolean;
  children: React.ReactNode;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-h`} className="scroll-mt-28">
      <header className="flex items-baseline gap-4 border-t-2 border-ink pt-4">
        <span className="font-mono text-[0.72rem] font-medium tracking-[0.14em] text-(--accent-ink)">
          {n}
        </span>
        <h2
          id={`${id}-h`}
          className="text-h3 [font-stretch:92%] text-ink"
        >
          {title}
        </h2>
      </header>
      <div
        className="mt-7 text-grey"
        style={wide ? undefined : { maxWidth: "var(--width-reading)" }}
      >
        {children}
      </div>
    </section>
  );
}

function List({ items }: { items: string[] }) {
  return (
    <ul className="space-y-2.5">
      {items.map((item) => (
        <li key={item} className="flex gap-3">
          <span
            aria-hidden
            className="mt-[10px] size-1.5 shrink-0 bg-(--accent)"
          />
          {item}
        </li>
      ))}
    </ul>
  );
}

interface ChapterDef {
  id: string;
  title: string;
  wide?: boolean;
  body: React.ReactNode;
}

export default async function WorkCaseStudyPage({ params }: Params) {
  const { slug } = await params;
  const cs = getCaseStudy(slug);
  if (!cs) notFound();

  const others = featuredSlugs
    .filter((s) => s !== cs.slug)
    .map((s) => caseStudies[s]);

  const visualGaps = cs.gaps?.filter((g) => g.section === "Visual walkthrough");
  const optionGaps = cs.gaps?.filter((g) => g.section === "Options considered");
  const trailingGaps = cs.gaps?.filter(
    (g) =>
      g.section !== "Visual walkthrough" && g.section !== "Options considered",
  );

  /* Assemble chapters from whatever content exists — numbering stays dense. */
  const defs: (ChapterDef | false)[] = [
    !!cs.overview && {
      id: "observation",
      title: copy.chapters.observation,
      body: (
        <>
          <p className="font-display text-[1.45rem] leading-snug font-medium tracking-tight text-ink">
            {cs.inquiry.observation}
          </p>
          <p className="mt-4">{cs.overview}</p>
        </>
      ),
    },
    !!(cs.problem || cs.context) && {
      id: "problem",
      title: copy.chapters.problem,
      body: (
        <>
          {cs.problem && <p>{cs.problem}</p>}
          {cs.context && (
            <p className="mt-5 border-l-[3px] border-(--accent) pl-4 text-sm">
              <span className={MONO_LABEL}>{copy.context} · </span>
              {cs.context}
            </p>
          )}
        </>
      ),
    },
    !!cs.responsibility && {
      id: "ownership",
      title: copy.chapters.ownership,
      wide: true,
      body: (
        <>
          {cs.team && (
            <p style={{ maxWidth: "var(--width-reading)" }}>{cs.team}</p>
          )}
          <div className="mt-6">
            <ResponsibilityMatrix data={cs.responsibility} />
          </div>
        </>
      ),
    },
    !!cs.constraints && {
      id: "constraints",
      title: copy.chapters.constraints,
      body: <List items={cs.constraints} />,
    },
    !!cs.questions && {
      id: "questions",
      title: copy.chapters.questions,
      body: (
        <ul className="border-t border-rule">
          {cs.questions.map((q) => (
            <li key={q} className="flex gap-4 border-b border-rule py-3.5">
              <span
                aria-hidden
                className="pt-1 font-mono text-[0.72rem] font-medium text-(--accent-ink)"
              >
                ?
              </span>
              <span className="font-display text-[1.15rem] leading-snug font-medium text-ink">
                {q}
              </span>
            </li>
          ))}
        </ul>
      ),
    },
    !!(cs.options || cs.decisions) && {
      id: "decisions",
      title: copy.chapters.decisions,
      wide: true,
      body: (
        <>
          {cs.options && (
            <>
              <p className={MONO_LABEL}>{copy.approaches}</p>
              <div className="mt-4 grid gap-px bg-rule md:grid-cols-3">
                {cs.options.map((o) => (
                  <ApproachCard key={o.approach} option={o} />
                ))}
              </div>
              {optionGaps?.map((g) => (
                <div key={g.section} className="mt-4">
                  <ContentPlaceholder gap={g} />
                </div>
              ))}
            </>
          )}
          {cs.decisions && (
            <div className="mt-12 grid gap-x-10 gap-y-12 md:grid-cols-2">
              {cs.decisions.map((d, i) => (
                <DecisionRecord
                  key={d.decision}
                  n={String(i + 1).padStart(2, "0")}
                  decision={d}
                />
              ))}
            </div>
          )}
        </>
      ),
    },
    !!(cs.technical || cs.architecture || cs.gallery || visualGaps?.length) && {
      id: "system",
      title: copy.chapters.system,
      wide: true,
      body: (
        <>
          {cs.technical && (
            <div style={{ maxWidth: "var(--width-reading)" }}>
              <List items={cs.technical} />
            </div>
          )}
          {cs.architecture && (
            <div className="mt-7">
              <ArchitectureDiagram
                title={cs.architecture.title}
                steps={cs.architecture.steps}
                note={cs.architecture.note}
              />
            </div>
          )}
          {cs.links?.article && (
            <p className="mt-5 border-l-[3px] border-(--accent) pl-4">
              <span className={MONO_LABEL}>{copy.writeUp} · </span>
              <a
                href={cs.links.article.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-medium text-(--accent-ink) underline decoration-1 underline-offset-4 transition-colors hover:text-ink"
              >
                {cs.links.article.label} ↗
              </a>
            </p>
          )}
          {cs.gallery && cs.gallery.length > 0 && (
            <div className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {cs.gallery.map((m, i) =>
                m.kind === "image" ? (
                  <figure key={m.src}>
                    <div className="relative aspect-[9/19] overflow-hidden bg-paper-soft">
                      <Image
                        src={m.src}
                        alt={m.alt}
                        fill
                        sizes="(max-width:640px) 90vw, (max-width:1024px) 45vw, 30vw"
                        className="object-cover"
                      />
                    </div>
                    {m.caption && (
                      <figcaption className="mt-3 font-mono text-[0.65rem] leading-relaxed tracking-[0.06em] text-grey">
                        {m.caption}
                      </figcaption>
                    )}
                  </figure>
                ) : (
                  <MediaFrame
                    key={i}
                    media={m}
                    className="aspect-[3/4]"
                    sizes="(max-width:640px) 100vw, 50vw"
                  />
                ),
              )}
            </div>
          )}
          {visualGaps?.map((g) => (
            <div key={g.section} className="mt-6">
              <ContentPlaceholder gap={g} />
            </div>
          ))}
          {cs.confidential && (
            <p className="mt-6 max-w-[62ch] border-t border-rule pt-4 font-mono text-[0.68rem] leading-relaxed tracking-[0.04em] text-grey">
              {copy.confidential}
            </p>
          )}
        </>
      ),
    },
    !!(cs.metrics || cs.results) && {
      id: "results",
      title: copy.chapters.results,
      wide: true,
      body: (
        <>
          {cs.metrics && <ProjectMetric metrics={cs.metrics} />}
          {cs.results && (
            <div
              className={cs.metrics ? "mt-8" : undefined}
              style={{ maxWidth: "var(--width-reading)" }}
            >
              <List items={cs.results} />
            </div>
          )}
        </>
      ),
    },
    !!cs.accessibility && {
      id: "accessibility",
      title: copy.chapters.accessibility,
      body: <List items={cs.accessibility} />,
    },
    !!(cs.learnings || cs.improvements || cs.nextSteps) && {
      id: "reflection",
      title: copy.chapters.reflection,
      body: (
        <div className="space-y-7">
          {cs.learnings && (
            <div>
              <p className={MONO_LABEL}>{copy.learned}</p>
              <div className="mt-3">
                <List items={cs.learnings} />
              </div>
            </div>
          )}
          {cs.improvements && (
            <div>
              <p className={MONO_LABEL}>{copy.improve}</p>
              <div className="mt-3">
                <List items={cs.improvements} />
              </div>
            </div>
          )}
          {cs.nextSteps && (
            <div>
              <p className={MONO_LABEL}>{copy.next}</p>
              <div className="mt-3">
                <List items={cs.nextSteps} />
              </div>
            </div>
          )}
          {trailingGaps && trailingGaps.length > 0 && (
            <div className="space-y-3">
              {trailingGaps.map((g) => (
                <ContentPlaceholder key={g.section} gap={g} />
              ))}
            </div>
          )}
        </div>
      ),
    },
  ];

  const chapters: (ChapterDef & { n: string })[] = defs
    .filter((c): c is ChapterDef => Boolean(c))
    .map((c, i) => ({ ...c, n: String(i + 1).padStart(2, "0") }));

  const meta: [string, string][] = [];
  if (cs.role) meta.push([copy.meta.role, cs.role]);
  if (cs.timeframe) meta.push([copy.meta.timeline, cs.timeframe]);
  if (cs.platforms) meta.push([copy.meta.platforms, cs.platforms.join(" · ")]);
  meta.push([
    copy.meta.keyResult,
    `${cs.keyMetric.value} — ${cs.keyMetric.label}`,
  ]);

  return (
    <>
      <article className="pt-28 pb-20 md:pt-36 md:pb-28" style={accentVars[cs.accent]}>
        <Container>
          <Link
            href="/work/"
            className="inline-flex items-center gap-1.5 font-mono text-[0.72rem] tracking-[0.14em] text-grey uppercase transition-colors hover:text-ink"
          >
            <ArrowLeft size={14} /> {copy.back}
          </Link>

          {/* Header */}
          <div className="mt-8">
            <ExperimentBar cs={cs} />
          </div>
          <div className="mt-10 grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-start lg:gap-16">
            <div>
              <h1 className="text-h2 [font-stretch:90%] text-ink text-balance">
                {cs.title}
              </h1>
              <p className="mt-7 max-w-[56ch] text-lead text-grey">
                {cs.summary}
              </p>

              <dl className="mt-10 border-t border-rule">
                {meta.map(([label, value]) => (
                  <div
                    key={label}
                    className="grid grid-cols-[6.5rem_1fr] gap-4 border-b border-rule py-3.5"
                  >
                    <dt className="pt-0.5 font-mono text-[0.6rem] font-medium tracking-[0.14em] text-grey uppercase">
                      {label}
                    </dt>
                    <dd className="text-[0.95rem] leading-snug text-ink">
                      {value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            {cs.posterApps ? (
              <div className="bg-paper-soft p-5 md:p-7">
                <p className="font-mono text-[0.62rem] font-semibold tracking-[0.16em] text-(--accent-ink) uppercase">
                  {cs.posterCopy?.label ?? copy.posterLabel}
                </p>
                <AppTrio
                  apps={cs.posterApps}
                  priority
                  className="mt-6"
                  note={cs.posterCopy?.note ?? copy.posterNote}
                />
              </div>
            ) : (
              <div className="bg-paper-soft p-5 md:p-7">
                <MediaFrame
                  media={cs.cover}
                  className="aspect-[4/3]"
                  sizes="(max-width:768px) 100vw, 45vw"
                  priority
                />
              </div>
            )}
          </div>

          {/* Body: sticky chapter index + chapters */}
          <div className="mt-20 gap-12 lg:grid lg:grid-cols-[190px_1fr] xl:gap-16">
            <aside className="hidden lg:block">
              <nav
                aria-label="Chapters"
                className="sticky top-24 border-t-2 border-ink pt-4"
              >
                <p className={MONO_LABEL}>{copy.indexLabel}</p>
                <ol className="mt-4">
                  {chapters.map((c) => (
                    <li key={c.id} className="border-b border-rule">
                      <a
                        href={`#${c.id}`}
                        className="flex items-baseline gap-3 py-2 font-mono text-[0.68rem] tracking-[0.12em] text-grey uppercase transition-colors hover:text-ink"
                      >
                        <span className="text-(--accent-ink)">{c.n}</span>
                        <span>{c.title}</span>
                      </a>
                    </li>
                  ))}
                </ol>
              </nav>
            </aside>

            <div className="space-y-16 md:space-y-20">
              {/* compact index for small screens */}
              <nav aria-label="Chapters" className="bg-paper-soft p-4 lg:hidden">
                <p className={MONO_LABEL}>{copy.indexLabel}</p>
                <ol className="mt-3 flex flex-wrap gap-x-4 gap-y-2">
                  {chapters.map((c) => (
                    <li key={c.id}>
                      <a
                        href={`#${c.id}`}
                        className="font-mono text-[0.68rem] tracking-[0.1em] text-grey uppercase hover:text-ink"
                      >
                        <span className="text-(--accent-ink)">{c.n}</span>{" "}
                        {c.title}
                      </a>
                    </li>
                  ))}
                </ol>
              </nav>

              {chapters.map((c) => (
                <Chapter
                  key={c.id}
                  id={c.id}
                  n={c.n}
                  title={c.title}
                  wide={c.wide}
                >
                  {c.body}
                </Chapter>
              ))}

              {/* Resources */}
              <div className="flex flex-wrap gap-2.5 border-t border-rule pt-8">
                {cs.links?.article && (
                  <a
                    href={cs.links.article.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={LINK_BTN}
                  >
                    {copy.links.article} <ArrowUpRight size={12} />
                  </a>
                )}
                {cs.links?.github && (
                  <a
                    href={cs.links.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={LINK_BTN}
                  >
                    {copy.links.github} <ArrowUpRight size={12} />
                  </a>
                )}
                {cs.links?.youtube && (
                  <a
                    href={cs.links.youtube}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={LINK_BTN}
                  >
                    {copy.links.youtube} <ArrowUpRight size={12} />
                  </a>
                )}
                <Link
                  href="#contact"
                  className="inline-flex items-center gap-1.5 bg-night px-4 py-2.5 font-mono text-[0.62rem] tracking-[0.14em] text-on-night uppercase transition-colors hover:bg-ink/80"
                >
                  {copy.links.ask}
                </Link>
              </div>
            </div>
          </div>

          {/* Closing nav */}
          {others.length > 0 && (
            <nav aria-label="More work" className="mt-24">
              <p className="font-mono text-eyebrow font-medium tracking-[0.16em] text-orange-deep uppercase">
                {copy.more}
              </p>
              <div className="mt-6 grid gap-x-10 gap-y-10 sm:grid-cols-2">
                {others.map((o) => (
                  <Link
                    key={o.slug}
                    href={`/work/${o.slug}/`}
                    style={accentVars[o.accent]}
                    className="group block border-t-2 border-ink pt-4"
                  >
                    <span className="flex items-center gap-3 font-mono text-[0.62rem] font-semibold tracking-[0.16em] text-ink uppercase">
                      Experiment {o.experiment.n}
                      <span aria-hidden className="h-px w-7 bg-ink/40" />
                      <span className="font-medium text-grey">
                        {o.experiment.kind}
                      </span>
                    </span>
                    <span className="mt-4 flex items-start justify-between gap-6">
                      <span className="font-display text-[1.4rem] leading-snug font-semibold tracking-tight text-ink transition-colors group-hover:text-(--accent-ink)">
                        {o.title}
                      </span>
                      <ArrowUpRight
                        aria-hidden
                        size={20}
                        className="mt-1 shrink-0 text-ink transition-colors group-hover:text-(--accent-ink)"
                      />
                    </span>
                  </Link>
                ))}
              </div>
            </nav>
          )}
        </Container>
      </article>

      <Contact />
    </>
  );
}
