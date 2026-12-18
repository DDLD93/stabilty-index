import Image from "next/image";
import { Download } from "lucide-react";
import { buttonVariants, LinkButton } from "@/components/ui/Button";
import { Container } from "@/components/ui/Layout";
import { ANNOUNCEMENT_POSTER, AWARDEES_2026, HONOURS_TITLE } from "@/lib/honors/awardees2026";
import { cn } from "@/lib/utils";

/**
 * The Honours announcement beside a five-by-two mosaic of the awardee portraits.
 * `band`: a section lower on the home page (h2). `hero`: the top of the home page (the page's h1).
 */
export function HonoursBand({ variant = "band" }: { variant?: "band" | "hero" }) {
  const hero = variant === "hero";
  const Heading = hero ? "h1" : "h2";

  return (
    <section className="bg-ink text-white">
      <Container className={hero ? "pt-10 pb-14 sm:pt-14 lg:py-16" : "py-section"}>
        <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)] lg:gap-16">
          <div className="max-w-xl">
            <div aria-hidden className="h-1 w-16 bg-gold" />
            <Heading className={cn("mt-6 text-white", hero ? "text-display" : "text-h2")}>{HONOURS_TITLE}</Heading>
            <p className={cn("text-lead text-white/85", hero ? "mt-5" : "mt-4")}>
              Meet the ten awardees recognised for work that made a real difference to Nigerians in 2026.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <LinkButton href="/honors#awardees" variant="gold">
                Meet the awardees
              </LinkButton>
              {hero ? (
                <a href={ANNOUNCEMENT_POSTER.src} download className={buttonVariants({ variant: "inverse" })}>
                  <Download aria-hidden className="size-5" />
                  Download the announcement
                </a>
              ) : null}
            </div>
          </div>
          <figure>
            <ul aria-label={`${HONOURS_TITLE} awardees`} className="grid grid-cols-5 gap-1.5 sm:gap-2">
              {AWARDEES_2026.map((a) => (
                <li key={a.number} className="relative aspect-[4/5] overflow-hidden bg-ink-2">
                  <Image
                    src={a.portrait}
                    alt={`${a.name}, ${a.category}`}
                    fill
                    priority={hero}
                    sizes="(min-width: 1024px) 8.5rem, 19vw"
                    className="object-cover"
                  />
                </li>
              ))}
            </ul>
            <figcaption className="mt-3 text-meta text-white/70">
              Portraits from the official {HONOURS_TITLE} awardee posters.
            </figcaption>
          </figure>
        </div>
      </Container>
    </section>
  );
}
