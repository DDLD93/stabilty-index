import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Download } from "lucide-react";
import { AwardeeCard } from "@/components/honors/AwardeeCard";
import { GoldRule } from "@/components/honors/shared";
import { buttonVariants, LinkButton } from "@/components/ui/Button";
import { PhotoCredit } from "@/components/ui/Figure";
import { Container, Section } from "@/components/ui/Layout";
import { Breadcrumb } from "@/components/ui/PageHeader";
import { ANNOUNCEMENT_POSTER, AWARDEES_2026, HONOURS_TITLE } from "@/lib/honors/awardees2026";
import { defaultMetadata } from "@/lib/metadata";
import { photos } from "@/lib/photos";

const DESCRIPTION =
  "Meet the ten awardees of NSI Honours 2026, recognised for work that made a real difference to Nigerians in 2026.";

export const metadata: Metadata = {
  ...defaultMetadata,
  title: `${HONOURS_TITLE}: the ten awardees`,
  description: DESCRIPTION,
  alternates: { canonical: "/honors" },
  openGraph: {
    ...defaultMetadata.openGraph,
    title: `${HONOURS_TITLE}: the ten awardees`,
    description: DESCRIPTION,
    url: "/honors",
    images: [
      {
        url: ANNOUNCEMENT_POSTER.src,
        width: ANNOUNCEMENT_POSTER.width,
        height: ANNOUNCEMENT_POSTER.height,
        alt: ANNOUNCEMENT_POSTER.alt,
      },
    ],
  },
  twitter: {
    ...defaultMetadata.twitter,
    title: `${HONOURS_TITLE}: the ten awardees`,
    description: DESCRIPTION,
    images: [ANNOUNCEMENT_POSTER.src],
  },
};

export default function HonorsPage() {
  return (
    <>
      <section className="relative isolate overflow-hidden bg-ink text-white">
        <Image src={photos.durbar.src} alt="" fill priority sizes="100vw" className="-z-10 object-cover" />
        <div aria-hidden className="absolute inset-0 -z-10 bg-ink/55 lg:bg-[linear-gradient(90deg,rgb(20_33_27/0.82)_0%,rgb(20_33_27/0.55)_55%,rgb(20_33_27/0.25)_100%)]" />
        <Container className="pt-8 pb-14 sm:pb-20">
          <Breadcrumb
            items={[{ href: "/", label: "Home" }, { label: "NSI Honours" }]}
            className="mb-10 text-white/75 [&_a]:text-white/85 [&_a]:decoration-white/40 [&_span[aria-current]]:text-white [&_svg]:text-white/60"
          />
          <div className="max-w-3xl">
            <GoldRule />
            <h1 className="mt-6 text-display text-white">{HONOURS_TITLE}</h1>
            <p className="mt-5 max-w-2xl text-lead text-white/85">
              Ten awardees, recognised for work that made a real difference to Nigerians in 2026.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <LinkButton href="#awardees" variant="gold">
                Meet the awardees
              </LinkButton>
              <a href={ANNOUNCEMENT_POSTER.src} download className={buttonVariants({ variant: "inverse" })}>
                <Download aria-hidden className="size-5" />
                Download the announcement
              </a>
            </div>
          </div>
        </Container>
        <Container className="pb-4">
          <PhotoCredit photo={photos.durbar} inverse />
        </Container>
      </section>

      <Section id="awardees" className="scroll-mt-20">
        <Container>
          <div className="max-w-2xl">
            <GoldRule />
            <h2 className="mt-6 text-h2">The ten awardees</h2>
            <p className="mt-4 text-lead text-ink-2">
              From public service and healthcare to security and youth development: the people, institutions and
              organisations honoured for their impact in 2026.
            </p>
          </div>
          <ol className="reveal-stagger mt-10 grid gap-y-10 sm:mt-12 md:grid-cols-2 md:gap-x-10 xl:grid-cols-5 xl:gap-x-6 xl:gap-y-14">
            {AWARDEES_2026.map((a) => (
              <li key={a.number}>
                <AwardeeCard awardee={a} layout="tile" headingLevel="h3" />
              </li>
            ))}
          </ol>
          <p className="mt-10 text-meta text-ink-3">Portraits are from the official NSI Honours 2026 awardee posters.</p>
        </Container>
      </Section>

      <Section tone="surface">
        <Container>
          <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,26rem)] lg:gap-16">
            <div className="max-w-xl">
              <h2 className="text-h2">Share the announcement</h2>
              <p className="mt-4 text-lead text-ink-2">
                Download the official poster with all ten awardees, or open any awardee’s own poster from their card
                above.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href={ANNOUNCEMENT_POSTER.src} download className={buttonVariants({ variant: "gold" })}>
                  <Download aria-hidden className="size-5" />
                  Download the announcement
                </a>
                <LinkButton href="/honors/winners" variant="secondary">
                  All awardees in a list
                </LinkButton>
              </div>
              <div className="mt-12 border-t border-line pt-6">
                <h3 className="font-serif text-h3 font-semibold">About NSI Honours</h3>
                <p className="mt-3 text-body text-ink-2">
                  NSI Honours is the annual recognition of the Nigeria Stability Index, a 24 Angels Initiative. Data for
                  Nigerians by Nigerians.
                </p>
                <p className="mt-3 text-body text-ink-2">
                  Questions?{" "}
                  <Link href="/contact" className="text-brand underline underline-offset-[0.22em]">
                    Contact the team
                  </Link>
                  .
                </p>
              </div>
            </div>
            <a
              href={ANNOUNCEMENT_POSTER.src}
              target="_blank"
              rel="noopener"
              className="mx-auto block w-full max-w-sm border border-line bg-ink lg:max-w-none"
            >
              <Image
                src={ANNOUNCEMENT_POSTER.src}
                alt={ANNOUNCEMENT_POSTER.alt}
                width={ANNOUNCEMENT_POSTER.width}
                height={ANNOUNCEMENT_POSTER.height}
                sizes="(min-width: 1024px) 26rem, 24rem"
                className="h-auto w-full"
              />
              <span className="sr-only"> (opens the full-size image in a new tab)</span>
            </a>
          </div>
        </Container>
      </Section>
    </>
  );
}
