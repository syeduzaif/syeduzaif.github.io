import { siteConfig } from "@/data/siteConfig";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/ui/Reveal";

/** Working with AI — three rules on one ruled strip, right after the process. */
export function WorkingWithAI() {
  const copy = siteConfig.sections.ai;

  return (
    <Section
      id="working-with-ai"
      labelledBy="working-with-ai-heading"
      className="pb-0 md:pb-0"
    >
      <Container>
        <SectionHeader
          eyebrow={copy.eyebrow}
          id="working-with-ai-heading"
          title={copy.heading}
        />
        <ol className="mt-12 grid border-t-2 border-ink md:grid-cols-3">
          {copy.rules.map((rule, i) => (
            <li
              key={rule}
              className="border-b border-rule py-7 pr-6 md:border-r md:pl-6 md:first:pl-0 md:last:border-r-0"
            >
              <Reveal delay={i * 0.05}>
                <p className="font-mono text-[0.62rem] font-medium tracking-[0.16em] text-orange-deep">
                  {String(i + 1).padStart(2, "0")}
                </p>
                <p className="mt-3 max-w-[22ch] font-display text-[1.35rem] leading-tight font-semibold tracking-tight text-ink">
                  {rule}
                </p>
              </Reveal>
            </li>
          ))}
        </ol>
      </Container>
    </Section>
  );
}
