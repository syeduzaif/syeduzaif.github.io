import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { voiceNotesPrivacy as policy } from "@/data/voiceNotesPrivacy";
import type { PolicySection } from "@/data/voiceNotesPrivacy";
import { routeMetadata } from "@/lib/seo";
import { Container } from "@/components/ui/Container";

export const metadata = routeMetadata({
  title: policy.title,
  description: policy.description,
  path: policy.path,
});

const EYEBROW =
  "font-mono text-eyebrow font-medium tracking-[0.16em] uppercase";
const H2 = "text-h3 [font-stretch:90%] text-ink text-balance";
const BODY = "max-w-[68ch] text-body text-ink";

function Bullets({ items }: { items: readonly string[] }) {
  return (
    <ul className="mt-5 max-w-[68ch] list-disc space-y-3 pl-5 text-body text-ink marker:text-grey">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

function Paragraphs({ items }: { items: readonly string[] }) {
  return (
    <>
      {items.map((p) => (
        <p key={p} className={`${BODY} mt-5 first:mt-0`}>
          {p}
        </p>
      ))}
    </>
  );
}

function Block({ section }: { section: PolicySection }) {
  return (
    <section
      aria-labelledby={section.id}
      className="border-t border-rule py-10 md:py-12"
    >
      <h2 id={section.id} className={H2}>
        {section.heading}
      </h2>
      <div className="mt-5">
        {section.paragraphs && <Paragraphs items={section.paragraphs} />}
        {section.bullets && <Bullets items={section.bullets} />}
        {section.after && (
          <div className="mt-5">
            <Paragraphs items={section.after} />
          </div>
        )}
      </div>
    </section>
  );
}

/**
 * Voice Notes privacy policy: a plain, readable document. Public URL for the
 * Google Play listing. All wording lives in `src/data/voiceNotesPrivacy.ts`.
 */
export default function VoiceNotesPrivacyPage() {
  const { stored, summary, contactSection } = policy;

  return (
    <article>
      <header className="pt-28 pb-12 md:pt-36 md:pb-16">
        <Container>
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 font-mono text-[0.72rem] tracking-[0.14em] text-grey uppercase transition-colors hover:text-ink"
          >
            <ArrowLeft size={14} /> {policy.back}
          </Link>

          <p className={`${EYEBROW} mt-10 text-orange-deep`}>{policy.eyebrow}</p>
          <h1 className="mt-5 max-w-[20ch] text-h2 [font-stretch:90%] text-ink text-balance">
            {policy.heading}
          </h1>
          <p className="mt-7 max-w-[60ch] text-lead text-grey">{policy.lead}</p>

          <dl className="mt-10 grid max-w-[68ch] gap-x-8 gap-y-3 font-mono text-[0.78rem] tracking-[0.06em] sm:grid-cols-[auto_1fr]">
            <dt className="text-grey uppercase">{policy.effectiveLabel}</dt>
            <dd className="text-ink">{policy.effective}</dd>
            <dt className="text-grey uppercase">{policy.developerLabel}</dt>
            <dd className="text-ink">{policy.developer}</dd>
            <dt className="text-grey uppercase">{policy.contactLabel}</dt>
            <dd className="text-ink">
              <a
                href={`mailto:${policy.contact}`}
                className="underline underline-offset-4 hover:text-orange-deep"
              >
                {policy.contact}
              </a>
            </dd>
          </dl>
        </Container>
      </header>

      <Container className="pb-24 md:pb-32">
        <Block section={summary} />

        <section
          aria-labelledby={stored.id}
          className="border-t border-rule py-10 md:py-12"
        >
          <h2 id={stored.id} className={H2}>
            {stored.heading}
          </h2>
          <dl className="mt-6 max-w-[68ch] divide-y divide-rule border-y border-rule">
            {stored.items.map((item) => (
              <div key={item.data} className="py-5">
                <dt className="font-medium text-ink">{item.data}</dt>
                <dd className="mt-2 text-body text-grey">
                  <span className="font-mono text-[0.72rem] tracking-[0.12em] uppercase">
                    {stored.columns.why}
                  </span>
                  {": "}
                  {item.why}
                </dd>
                <dd className="mt-1 text-body text-grey">
                  <span className="font-mono text-[0.72rem] tracking-[0.12em] uppercase">
                    {stored.columns.where}
                  </span>
                  {": "}
                  {item.where}
                </dd>
              </div>
            ))}
          </dl>
          <div className="mt-6">
            <Paragraphs items={stored.after} />
          </div>
        </section>

        {policy.sections.map((section) => (
          <Block key={section.id} section={section} />
        ))}

        <section
          aria-labelledby={contactSection.id}
          className="border-t border-rule py-10 md:py-12"
        >
          <h2 id={contactSection.id} className={H2}>
            {contactSection.heading}
          </h2>
          <p className={`${BODY} mt-5`}>
            {contactSection.lead}{" "}
            <a
              href={`mailto:${policy.contact}`}
              className="underline underline-offset-4 hover:text-orange-deep"
            >
              {policy.contact}
            </a>
          </p>
        </section>
      </Container>
    </article>
  );
}
