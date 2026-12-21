import { dayOrder, restaurant, type DayKey, type OpeningSlot } from "../content/restaurant.ts";

const jsDayToKey: DayKey[] = ["su", "mo", "tu", "we", "th", "fr", "sa"];

/** Current weekday and minutes in Europe/Berlin, independent of the server/browser timezone. */
export function berlinNow(date = new Date()): { day: DayKey; minutes: number } {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Europe/Berlin",
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(date);
  const wd = parts.find((p) => p.type === "weekday")?.value ?? "Mon";
  const h = Number(parts.find((p) => p.type === "hour")?.value ?? 0);
  const m = Number(parts.find((p) => p.type === "minute")?.value ?? 0);
  const map: Record<string, DayKey> = { Mon: "mo", Tue: "tu", Wed: "we", Thu: "th", Fri: "fr", Sat: "sa", Sun: "su" };
  return { day: map[wd] ?? jsDayToKey[date.getDay()]!, minutes: h * 60 + m };
}

const toMin = (t: string) => {
  const [h, m] = t.split(":").map(Number);
  return (h ?? 0) * 60 + (m ?? 0);
};

export function slotFor(day: DayKey, hours: readonly OpeningSlot[] = restaurant.hours): OpeningSlot | undefined {
  return hours.find((s) => s.days.includes(day));
}

export type OpenState =
  | { kind: "open"; closes: string }
  | { kind: "later"; opens: string }
  | { kind: "closed"; nextDay?: DayKey; opens?: string };

export function openState(date = new Date(), hours: readonly OpeningSlot[] = restaurant.hours): OpenState {
  const { day, minutes } = berlinNow(date);
  const today = slotFor(day, hours);
  if (today) {
    if (minutes >= toMin(today.opens) && minutes < toMin(today.closes)) return { kind: "open", closes: today.closes };
    if (minutes < toMin(today.opens)) return { kind: "later", opens: today.opens };
  }
  const idx = dayOrder.indexOf(day);
  for (let i = 1; i <= 7; i++) {
    const d = dayOrder[(idx + i) % 7]!;
    const s = slotFor(d, hours);
    if (s) return { kind: "closed", nextDay: d, opens: s.opens };
  }
  return { kind: "closed" };
}

/** Groups consecutive days with identical slots, e.g. Mo–Fr 17:00–22:00 */
export function groupedHours(hours: readonly OpeningSlot[] = restaurant.hours) {
  return hours.map((s) => ({ from: s.days[0]!, to: s.days[s.days.length - 1]!, opens: s.opens, closes: s.closes }));
}

/** schema.org OpeningHoursSpecification */
export function schemaOpeningHours(hours: readonly OpeningSlot[] = restaurant.hours) {
  const names: Record<DayKey, string> = { mo: "Monday", tu: "Tuesday", we: "Wednesday", th: "Thursday", fr: "Friday", sa: "Saturday", su: "Sunday" };
  return hours.map((s) => ({
    "@type": "OpeningHoursSpecification",
    dayOfWeek: s.days.map((d) => `https://schema.org/${names[d]}`),
    opens: s.opens,
    closes: s.closes,
  }));
}
