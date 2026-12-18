import Image from "next/image";
import type { Awardee } from "@/lib/honors/awardees2026";
import { cn } from "@/lib/utils";

type Props = {
  awardee: Awardee;
  /**
   * `tile`: the landing grid. Portrait beside the text up to `xl`, stacked above it in the five-across grid from `xl`.
   * `row`: portrait beside the text at every width, for the awardees list and the category page panel.
   */
  layout?: "tile" | "row";
  /** Heading level for the awardee's name, to follow the page outline. */
  headingLevel?: "h2" | "h3";
  className?: string;
};

/** One NSI Honours awardee: official portrait, category, name and who receives the award. */
export function AwardeeCard({ awardee: a, layout = "tile", headingLevel = "h3", className }: Props) {
  const Heading = headingLevel;
  const tile = layout === "tile";
  const number = String(a.number).padStart(2, "0");

  return (
    <article
      className={cn(
        "group grid items-start",
        tile
          ? "grid-cols-[6.5rem_minmax(0,1fr)] gap-x-4 sm:grid-cols-[8rem_minmax(0,1fr)] sm:gap-x-5 xl:flex xl:flex-col xl:items-stretch"
          : "grid-cols-[6.5rem_minmax(0,1fr)] gap-x-4 sm:grid-cols-[10rem_minmax(0,1fr)] sm:gap-x-6",
        className,
      )}
    >
      {/* The portrait repeats the "View poster" link for pointer users; keyboard and screen readers get the text link. */}
      <a
        href={a.poster}
        target="_blank"
        rel="noopener"
        tabIndex={-1}
        aria-hidden
        className={cn("relative block aspect-[4/5] overflow-hidden bg-ink", tile && "xl:w-full")}
      >
        <Image
          src={a.portrait}
          alt={a.alt}
          fill
          sizes={tile ? "(min-width: 1280px) 15rem, (min-width: 640px) 8rem, 6.5rem" : "(min-width: 640px) 10rem, 6.5rem"}
          className="object-cover transition-transform duration-300 ease-[var(--ease-out-strong)] [@media(hover:hover)]:group-hover:scale-[1.03]"
        />
      </a>

      <div className={cn(tile && "border-t-4 border-gold pt-3 xl:pt-4")}>
        <p className="text-small font-semibold text-gold-ink">
          <span className="tabular-nums">{number}</span>
          <span aria-hidden> · </span>
          <span className="sr-only">, </span>
          {a.category}
        </p>
        <Heading className="mt-1 font-serif text-h3 font-semibold text-balance">{a.name}</Heading>
        {a.project ? <p className="mt-1 text-small font-semibold text-ink-2">{a.project}</p> : null}
        {a.role ? <p className="mt-2 text-small text-ink-2">{a.role}</p> : null}
        {a.representative ? (
          <p className="mt-2 text-small text-ink-2">
            Represented by <span className="font-semibold text-ink">{a.representative.name}</span>, {a.representative.title}
          </p>
        ) : null}
        <a
          href={a.poster}
          target="_blank"
          rel="noopener"
          className="mt-2 inline-flex min-h-11 items-center text-small font-semibold text-brand underline decoration-1 underline-offset-[0.22em] [@media(hover:hover)]:hover:decoration-2"
        >
          View poster
          <span className="sr-only">
            {" "}
            for {a.name} (opens the image in a new tab)
          </span>
        </a>
      </div>
    </article>
  );
}
