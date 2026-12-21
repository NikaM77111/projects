import Link from "next/link";
import { restaurant } from "@/content/restaurant";

/** Text wordmark – no logo file was supplied (see docs/OPEN-ITEMS.md). */
export function Wordmark({ homeHref, tone = "ink" }: { homeHref: string; tone?: "ink" | "paper" }) {
  return (
    <Link
      href={homeHref}
      className={`group inline-flex min-h-11 flex-col justify-center no-underline ${tone === "paper" ? "text-paper" : "text-ink"}`}
    >
      <span className="font-serif text-[1.35rem] leading-none tracking-[0.01em]">
        Golden Fleece
      </span>
      <span className="mt-1 flex items-baseline gap-2 whitespace-nowrap text-[0.68rem] font-semibold uppercase leading-none tracking-[0.2em] text-brass-ink">
        <span className={tone === "paper" ? "text-brass-light" : ""}>Friedrichshain</span>
        <span lang="ka" className={`hidden font-ka normal-case md:inline tracking-normal ${tone === "paper" ? "text-brass-light" : ""}`} aria-hidden="true">
          {restaurant.nameKa}
        </span>
      </span>
    </Link>
  );
}
