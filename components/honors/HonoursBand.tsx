import Image from "next/image";
import { LinkButton } from "@/components/ui/Button";
import { Container } from "@/components/ui/Layout";
import { AWARDEES_2026, HONOURS_TITLE } from "@/lib/honors/awardees2026";

/** Home page Honours band: the announcement beside a five-by-two mosaic of the awardee portraits. */
export function HonoursBand() {
  return (
    <section className="bg-ink text-white">
      <Container className="py-section">
        <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)] lg:gap-16">
          <div className="max-w-xl">
            <div aria-hidden className="h-1 w-16 bg-gold" />
            <h2 className="mt-6 text-h2 text-white">{HONOURS_TITLE}</h2>
            <p className="mt-4 text-lead text-white/85">
              Meet the ten awardees recognised for work that made a real difference to Nigerians in 2026.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <LinkButton href="/honors#awardees" variant="gold">
                Meet the awardees
              </LinkButton>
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
