import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { timeline } from "@/data/timeline";
import { aboutPage, principles, aboutStory } from "@/data/about";
import { siteConfig } from "@/data/siteConfig";
import { routeMetadata } from "@/lib/seo";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/ui/Reveal";
import { Contact } from "@/components/sections/Contact";
import { slugify } from "@/lib/utils";

export const metadata = routeMetadata({
  title: "About Syed Uzaif — Mobile Product Engineer",
  description:
    "Syed Uzaif is a Mobile Product Engineer who combines Flutter engineering, product ownership, and visual storytelling to build and communicate thoughtful mobile experiences.",
  path: "/about/",
});

const EYEBROW =
  "font-mono text-eyebrow font-medium tracking-[0.16em] uppercase";

const index = (i: number) => String(i + 1).padStart(2, "0");

/**
 * About — Signal Spec: masthead with a flat portrait, the story as a ruled,
 * numbered report, the journey as a spec strip, working principles on the
 * night band, then the same contact block that closes the homepage.
 */
export default function AboutPage() {
  const preview = siteConfig.sections.about;

  return (
    <>
      <article>
        {/* Masthead */}
        <header className="pt-28 pb-16 md:pt-36 md:pb-24">
          <Container>
            <Link
              href="/#about"
              className="inline-flex items-center gap-1.5 font-mono text-[0.72rem] tracking-[0.14em] text-grey uppercase transition-colors hover:text-ink"
            >
              <ArrowLeft size={14} /> {aboutPage.back}
            </Link>

            <div className="mt-10 grid gap-12 md:grid-cols-[1.2fr_0.8fr] md:items-end md:gap-16">
              <div>
                <p className={`${EYEBROW} text-orange-deep`}>
                  {aboutPage.eyebrow}
                </p>
                <h1 className="mt-5 text-h2 [font-stretch:90%] text-ink text-balance">
                  {aboutPage.heading}
                </h1>
                <p className="mt-7 max-w-[52ch] text-lead text-grey">
                  {aboutPage.lead}
                </p>
              </div>

              <figure className="w-full max-w-[400px] md:justify-self-end">
                <div className="relative aspect-[4/5] overflow-hidden bg-paper-soft">
                  <Image
                    src="/images/profile.webp"
                    alt={aboutPage.photoAlt}
                    fill
                    sizes="(max-width:768px) 100vw, 400px"
                    loading="eager"
                    fetchPriority="high"
                    className="object-cover"
                  />
                  <figcaption className="absolute bottom-3 left-3 bg-paper px-2.5 py-1.5 font-mono text-[0.6rem] font-semibold tracking-[0.14em] text-ink uppercase">
                    {preview.photoLabel}
                  </figcaption>
                </div>
                <p className="mt-3 font-mono text-[0.65rem] tracking-[0.1em] text-grey">
                  {preview.photoCaption}
                </p>
              </figure>
            </div>
          </Container>
        </header>

        {/* The story — a ruled, numbered report */}
        <section aria-label={aboutPage.story.eyebrow} className="pb-20 md:pb-28">
          <Container>
            <p className={`${EYEBROW} pb-4 text-grey`}>
              {aboutPage.story.eyebrow}
            </p>
            <div className="border-t-2 border-ink">
              {aboutStory.map((part, i) => (
                <section
                  key={part.heading}
                  aria-labelledby={slugify(part.heading)}
                  className="border-b border-rule py-10 md:py-12"
                >
                  <Reveal className="grid gap-5 md:grid-cols-[4rem_minmax(0,0.8fr)_minmax(0,1.2fr)] md:gap-10">
                    <span
                      aria-hidden
                      className="font-mono text-[0.72rem] font-medium tracking-[0.14em] text-orange-deep md:pt-2"
                    >
                      {index(i)}
                    </span>
                    <h2
                      id={slugify(part.heading)}
                      className="text-h3 [font-stretch:92%] text-ink text-balance"
                    >
                      {part.heading}
                    </h2>
                    <div className="max-w-[62ch] space-y-4 text-grey">
                      {part.paragraphs.map((para, j) => (
                        <p key={j}>{para}</p>
                      ))}
                    </div>
                  </Reveal>
                </section>
              ))}
            </div>
          </Container>
        </section>

        {/* The journey — a spec strip, read left to right */}
        <section aria-labelledby="journey" className="pb-20 md:pb-28">
          <Container>
            <SectionHeader
              eyebrow={aboutPage.journey.eyebrow}
              id="journey"
              title={aboutPage.journey.heading}
            />
            <ol className="mt-12 grid border-t-2 border-ink sm:grid-cols-2 lg:grid-cols-5">
              {timeline.map((item, i) => (
                <li
                  key={item.label}
                  className="border-b border-rule py-7 pr-6 lg:border-r lg:pl-6 lg:first:pl-0 lg:last:border-r-0"
                >
                  <Reveal delay={i * 0.05}>
                    <p className="font-mono text-[0.62rem] font-medium tracking-[0.16em] text-orange-deep">
                      {index(i)}
                    </p>
                    <p className="mt-3 font-display text-[1.35rem] leading-tight font-semibold tracking-tight text-ink">
                      {item.label}
                    </p>
                    <p className="mt-3 max-w-[26ch] text-[0.88rem] leading-snug text-grey">
                      {item.detail}
                    </p>
                  </Reveal>
                </li>
              ))}
            </ol>
          </Container>
        </section>

        {/* How I work — the night band */}
        <Section labelledBy="principles" className="bg-night">
          <Container>
            <SectionHeader
              eyebrow={aboutPage.principles.eyebrow}
              id="principles"
              title={aboutPage.principles.heading}
              onNight
            />
            <ul className="mt-12 grid gap-px bg-[#F1F1EC26] sm:grid-cols-2 lg:grid-cols-3">
              {principles.map((p, i) => (
                <li key={p} className="bg-night-2 p-6 md:p-7">
                  <Reveal delay={i * 0.04}>
                    <p className="font-mono text-[0.62rem] font-medium tracking-[0.16em] text-orange">
                      {index(i)}
                    </p>
                    <p className="mt-8 font-display text-[1.35rem] leading-tight font-semibold tracking-tight text-on-night">
                      {p}
                    </p>
                  </Reveal>
                </li>
              ))}
            </ul>
          </Container>
        </Section>
      </article>

      <Contact />
    </>
  );
}
