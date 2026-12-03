import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { siteConfig } from "@/data/siteConfig";
import { Container } from "@/components/ui/Container";

/** 404 — Signal Spec: a ruled report header with one oversized figure. */
export default function NotFound() {
  const copy = siteConfig.notFound;

  return (
    <Container className="flex min-h-[80vh] flex-col justify-center pt-28 pb-20 md:pt-36 md:pb-28">
      <p className="font-mono text-eyebrow font-medium tracking-[0.16em] text-orange-deep uppercase">
        {copy.eyebrow}
      </p>
      <div className="mt-5 grid gap-8 border-t-2 border-ink pt-8 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] md:items-end md:gap-16">
        <p
          aria-hidden
          className="font-display text-[clamp(6rem,22vw,14rem)] leading-[0.8] font-bold [font-stretch:88%] text-ink"
        >
          {copy.code}
        </p>
        <div className="md:pb-2">
          <h1 className="text-h3 [font-stretch:92%] text-ink text-balance">
            {copy.heading}
          </h1>
          <p className="mt-4 max-w-[46ch] text-grey">{copy.body}</p>
          <Link
            href="/"
            className="mt-8 inline-flex items-center gap-1.5 border border-ink px-4 py-2.5 font-mono text-[0.62rem] tracking-[0.14em] text-ink uppercase transition-colors hover:bg-ink hover:text-paper"
          >
            <ArrowLeft size={14} /> {copy.back}
          </Link>
        </div>
      </div>
    </Container>
  );
}
