"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { Placeholder } from "./Placeholder";

export interface GalleryItem {
  subject: string;
  /** Set once a licensed photo exists: path under /public/images */
  src?: string;
  alt?: string;
  shape: "tall" | "wide" | "square";
}

interface Labels { open: string; close: string; prev: string; next: string; placeholder: string; of: string }

/** Grid + accessible lightbox (native <dialog>: focus trap, Escape, arrow keys). */
export function Gallery({ items, labels }: { items: GalleryItem[]; labels: Labels }) {
  const [index, setIndex] = useState<number | null>(null);
  const openedFrom = useRef<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const triggerRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const open = (i: number) => { openedFrom.current = i; setIndex(i); dialogRef.current?.showModal(); };
  const close = useCallback(() => dialogRef.current?.close(), []);
  const step = useCallback((dir: 1 | -1) => setIndex((i) => (i === null ? i : (i + dir + items.length) % items.length)), [items.length]);

  useEffect(() => {
    const dlg = dialogRef.current;
    if (!dlg) return;
    const onClose = () => {
      setIndex(null);
      const from = openedFrom.current;
      if (from !== null) requestAnimationFrame(() => triggerRefs.current[from]?.focus());
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    dlg.addEventListener("close", onClose);
    dlg.addEventListener("keydown", onKey);
    return () => { dlg.removeEventListener("close", onClose); dlg.removeEventListener("keydown", onKey); };
  }, [step]);

  const shape = { tall: "row-span-2", wide: "col-span-2", square: "" };
  const current = index !== null ? items[index] : undefined;

  return (
    <>
      <ul className="grid grid-flow-dense auto-rows-[11rem] grid-cols-2 gap-3 sm:auto-rows-[15rem] md:auto-rows-[clamp(14rem,20vw,19rem)] md:grid-cols-3 md:gap-4">
        {items.map((item, i) => (
          <li key={item.subject} className={shape[item.shape]}>
            <button
              ref={(el) => { triggerRefs.current[i] = el; }}
              type="button"
              onClick={() => open(i)}
              className="group block h-full w-full text-left"
              aria-haspopup="dialog"
            >
              <span className="sr-only">{labels.open}: </span>
              {item.src ? (
                <span className="relative block h-full w-full overflow-hidden bg-paper-2">
                  <Image src={item.src} alt={item.alt ?? ""} fill sizes="(min-width: 768px) 33vw, 50vw" className="object-cover transition-transform duration-500 group-hover:scale-[1.02]" />
                </span>
              ) : (
                <Placeholder subject={item.subject} label={labels.placeholder} className="h-full w-full transition-colors group-hover:border-brass" />
              )}
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialogRef}
        aria-label={current ? (current.alt ?? current.subject) : labels.open}
        className="m-auto h-[100dvh] max-h-none w-full max-w-none bg-ink p-0 text-paper sm:h-[90dvh] sm:max-w-5xl"
        onClick={(e) => { if (e.target === dialogRef.current) close(); }}
      >
        <div className="on-dark flex h-full flex-col">
          <div className="flex items-center justify-between px-4 py-2 pt-[max(0.5rem,env(safe-area-inset-top))]">
            <p aria-live="polite" className="text-sm tabular-nums text-paper/70">
              {index !== null ? `${index + 1} ${labels.of} ${items.length}` : ""}
            </p>
            <button type="button" onClick={close} className="inline-flex min-h-11 items-center gap-2 px-2 text-sm font-semibold">
              {labels.close}
              <svg width="16" height="16" viewBox="0 0 18 18" aria-hidden="true"><path d="M3 3l12 12M15 3L3 15" stroke="currentColor" strokeWidth="1.5" /></svg>
            </button>
          </div>
          <div className="relative flex-1 px-4">
            {current && (current.src ? (
              <Image src={current.src} alt={current.alt ?? ""} fill sizes="100vw" className="object-contain" />
            ) : (
              <Placeholder subject={current.subject} label={labels.placeholder} className="h-full w-full" />
            ))}
          </div>
          <div className="flex justify-between px-4 py-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
            <button type="button" onClick={() => step(-1)} className="btn btn-ghost min-w-28">← {labels.prev}</button>
            <button type="button" onClick={() => step(1)} className="btn btn-ghost min-w-28">{labels.next} →</button>
          </div>
        </div>
      </dialog>
    </>
  );
}
