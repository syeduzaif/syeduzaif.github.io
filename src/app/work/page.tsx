import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { featuredSlugs, caseStudies } from "@/data/caseStudies";
import { siteConfig } from "@/data/siteConfig";
import { workCopy } from "@/data/workCopy";
import { routeMetadata } from "@/lib/seo";
import { accentVars } from "@/lib/accents";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { Contact } from "@/components/sections/Contact";
import {
  ExperimentBar,
  InquiryTable,
} from "@/components/sections/FeaturedWork";

export const metadata = routeMetadata({
  title: "Product and Flutter Case Studies",
  description:
    "Selected product and Flutter case studies by Syed Uzaif — a production education platform (SimpliEd), an independent budgeting product (Budget Buddy), and a privacy-first on-device voice-notes app (Voice Notes Local).",
  path: "/work/",
});

/** The full experiment index — each entry a ruled technical report header. */
export default function WorkIndexPage() {
  const copy = workCopy.index;

  return (
    <>
      <div className="pt-28 pb-20 md:pt-36 md:pb-28">
        <Container>
          <p className="font-mono text-eyebrow font-medium tracking-[0.16em] text-orange-deep uppercase">
            {copy.eyebrow}
          </p>
          <div className="mt-5 gap-10 md:grid md:grid-cols-[1.25fr_1fr] md:items-end">
            <h1 className="text-h2 [font-stretch:90%] text-ink text-balance">
              {siteConfig.work.heading}
            </h1>
            <p className="mt-5 max-w-[46ch] text-lead text-grey md:mt-0">
              {siteConfig.work.intro}
            </p>
          </div>

          <ol className="mt-16 space-y-16 md:mt-20 md:space-y-24">
            {featuredSlugs.map((slug) => {
              const cs = caseStudies[slug];
              return (
                <li key={slug} style={accentVars[cs.accent]}>
                  <Reveal>
                    <ExperimentBar cs={cs} />
                    <div className="mt-8 grid gap-8 md:grid-cols-[7rem_minmax(0,1fr)] lg:grid-cols-[9rem_minmax(0,1.3fr)_minmax(0,0.7fr)] lg:gap-12">
                      <p
                        aria-hidden
                        className="font-display text-[5rem] leading-[0.8] font-bold [font-stretch:88%] text-(--accent)"
                      >
                        {cs.experiment.n}
                      </p>

                      <div>
                        <h2 className="text-h3 [font-stretch:92%] text-ink text-balance">
                          <Link
                            href={`/work/${slug}/`}
                            className="transition-colors hover:text-(--accent-ink)"
                          >
                            {cs.title}
                          </Link>
                        </h2>
                        <p className="mt-4 max-w-[58ch] text-grey">
                          {cs.summary}
                        </p>
                        <InquiryTable cs={cs} />
                        <Link
                          href={`/work/${slug}/`}
                          className="mt-6 inline-flex items-center gap-1.5 border-b border-ink pb-1 text-[0.95rem] font-medium text-ink transition-colors hover:border-(--accent-ink) hover:text-(--accent-ink)"
                        >
                          {copy.read} <ArrowUpRight size={15} />
                        </Link>
                      </div>

                      <div className="md:col-start-2 lg:col-start-3">
                        <div className="bg-paper-soft p-5">
                          <p className="font-mono text-[0.6rem] font-medium tracking-[0.14em] text-grey uppercase">
                            {copy.keyResult}
                          </p>
                          <p className="mt-3 font-display text-[1.6rem] leading-none font-semibold tracking-tight text-ink">
                            {cs.keyMetric.value}
                          </p>
                          <p className="mt-2 text-[0.88rem] leading-snug text-grey">
                            {cs.keyMetric.label}
                          </p>
                        </div>
                        {cs.stack && (
                          <ul className="mt-5 flex flex-wrap gap-x-3 gap-y-1.5">
                            {cs.stack.map((tech) => (
                              <li
                                key={tech}
                                className="font-mono text-[0.6rem] tracking-[0.12em] text-grey uppercase after:ml-3 after:text-ink/25 after:content-['·'] last:after:content-none"
                              >
                                {tech}
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>
                    </div>
                  </Reveal>
                </li>
              );
            })}
          </ol>
        </Container>
      </div>

      <Contact />
    </>
  );
}
