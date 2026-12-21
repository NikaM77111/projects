import type { Dictionary } from "@/i18n/de";
import { groupedHours, openState } from "@/lib/hours";
import { fill } from "@/lib/format";

export function HoursList({ t, className = "" }: { t: Dictionary; className?: string }) {
  return (
    <dl className={`grid grid-cols-[auto_minmax(0,1fr)] gap-x-6 gap-y-1 tabular-nums ${className}`}>
      {groupedHours().map((g) => (
        <div key={g.from} className="contents">
          <dt>
            <abbr title={`${t.days[g.from]} – ${t.days[g.to]}`} className="no-underline">
              {t.daysShort[g.from]}–{t.daysShort[g.to]}
            </abbr>
          </dt>
          <dd>
            {g.opens}–{g.closes}
          </dd>
        </div>
      ))}
    </dl>
  );
}

export function OpenStatus({ t, className = "" }: { t: Dictionary; className?: string }) {
  const s = openState();
  const text =
    s.kind === "open"
      ? fill(t.status.open, { time: s.closes })
      : s.kind === "later"
        ? fill(t.status.later, { time: s.opens })
        : s.nextDay
          ? fill(t.status.closed, { day: t.days[s.nextDay], time: s.opens ?? "" })
          : "";
  return (
    <p className={`flex items-center gap-2.5 ${className}`}>
      <span
        aria-hidden="true"
        className={`inline-block size-2 rounded-full ${s.kind === "open" ? "bg-ok" : "bg-brass"}`}
      />
      <span>{text}</span>
    </p>
  );
}
