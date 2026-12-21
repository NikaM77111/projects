/**
 * Clearly marked image placeholder. Replace with <Image> once licensed photos exist
 * (see docs/PHOTO-SHOTLIST.md). Never present this as a real photograph.
 */
export function Placeholder({
  subject,
  label,
  className = "",
}: {
  subject: string;
  label: string;
  className?: string;
}) {
  return (
    <div role="img" aria-label={`${label}: ${subject}`} className={`ph ${className}`}>
      <span className="absolute bottom-3 left-3 right-3 flex flex-col gap-0.5 bg-paper/90 px-3 py-2 text-[0.78rem] leading-snug">
        <span className="font-semibold uppercase tracking-[0.14em] text-brass-ink">{label}</span>
        <span className="text-ink-soft">{subject}</span>
      </span>
    </div>
  );
}
