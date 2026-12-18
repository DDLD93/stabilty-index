import type { Metadata } from "next";
import { Download } from "lucide-react";
import { AwardeeCard } from "@/components/honors/AwardeeCard";
import { GoldRule } from "@/components/honors/shared";
import { buttonVariants, LinkButton } from "@/components/ui/Button";
import { Container } from "@/components/ui/Layout";
import { PageHeader } from "@/components/ui/PageHeader";
import { ANNOUNCEMENT_POSTER, AWARDEES_2026, HONOURS_TITLE } from "@/lib/honors/awardees2026";
import { defaultMetadata } from "@/lib/metadata";

const DESCRIPTION = "The ten awardees of NSI Honours 2026, with their award categories and official posters.";

export const metadata: Metadata = {
  ...defaultMetadata,
  title: `${HONOURS_TITLE} awardees`,
  description: DESCRIPTION,
  alternates: { canonical: "/honors/winners" },
  openGraph: {
    ...defaultMetadata.openGraph,
    title: `${HONOURS_TITLE} awardees`,
    description: DESCRIPTION,
    url: "/honors/winners",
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
    title: `${HONOURS_TITLE} awardees`,
    description: DESCRIPTION,
    images: [ANNOUNCEMENT_POSTER.src],
  },
};

export default function WinnersPage() {
  return (
    <>
      <PageHeader
        crumbs={[{ href: "/", label: "Home" }, { href: "/honors", label: "NSI Honours" }, { label: "Awardees" }]}
        title={`${HONOURS_TITLE} awardees`}
        lede="Ten awardees, recognised for work that made a real difference to Nigerians in 2026, in the order of the official list."
        actions={
          <>
            <a href={ANNOUNCEMENT_POSTER.src} download className={buttonVariants({ variant: "gold" })}>
              <Download aria-hidden className="size-5" />
              Download the announcement
            </a>
            <LinkButton href="/honors" variant="secondary">
              About NSI Honours
            </LinkButton>
          </>
        }
      />
      <Container className="py-10 sm:py-14">
        <ol className="grid gap-x-12 gap-y-12 lg:grid-cols-2 lg:gap-y-14">
          {AWARDEES_2026.map((a) => (
            <li key={a.number}>
              <GoldRule />
              <AwardeeCard awardee={a} layout="row" headingLevel="h2" className="mt-5" />
            </li>
          ))}
        </ol>
        <p className="mt-12 text-meta text-ink-3">Portraits are from the official NSI Honours 2026 awardee posters.</p>
      </Container>
    </>
  );
}
