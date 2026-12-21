"use client";

import { useEffect, useId, useRef, useState } from "react";
import type { Dictionary } from "@/i18n/de";
import { OPEN_SETTINGS_EVENT, saveConsent, useConsent } from "@/lib/consent";

/**
 * Privacy settings dialog. There is intentionally no first-visit banner: nothing that
 * requires consent is loaded automatically (see docs/PRIVACY-CONFIG.md).
 */
export function PrivacySettings({ t }: { t: Dictionary["consent"] }) {
  const ref = useRef<HTMLDialogElement>(null);
  const consent = useConsent();
  const [map, setMap] = useState(false);
  const [saved, setSaved] = useState(false);
  const titleId = useId();
  const mapId = useId();

  useEffect(() => {
    const open = () => {
      setMap(consent?.externalMedia ?? false);
      setSaved(false);
      ref.current?.showModal();
    };
    window.addEventListener(OPEN_SETTINGS_EVENT, open);
    return () => window.removeEventListener(OPEN_SETTINGS_EVENT, open);
  }, [consent]);

  const commit = (value: boolean) => {
    setMap(value);
    saveConsent(value);
    setSaved(true);
  };

  return (
    <dialog
      ref={ref}
      aria-labelledby={titleId}
      className="m-0 mt-auto max-h-[92dvh] w-full max-w-none bg-paper p-0 text-ink sm:m-auto sm:max-w-lg"
      onClick={(e) => { if (e.target === ref.current) ref.current?.close(); }}
    >
      <div className="flex flex-col gap-5 p-6 pb-[calc(1.5rem+env(safe-area-inset-bottom))] sm:p-8">
        <div className="flex items-start justify-between gap-4">
          <h2 id={titleId} className="text-2xl">{t.title}</h2>
          <button type="button" onClick={() => ref.current?.close()} className="-mr-2 -mt-1 inline-flex size-11 items-center justify-center" aria-label={t.close}>
            <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><path d="M3 3l12 12M15 3L3 15" stroke="currentColor" strokeWidth="1.5" /></svg>
          </button>
        </div>
        <p className="text-[0.95rem] text-ink-soft">{t.intro}</p>

        <fieldset className="border-t border-line">
          <legend className="sr-only">{t.title}</legend>
          <div className="flex items-start justify-between gap-4 border-b border-line py-4">
            <div>
              <p className="font-semibold">{t.necessaryTitle}</p>
              <p className="text-sm text-ink-soft">{t.necessaryText}</p>
            </div>
            <span className="shrink-0 pt-0.5 text-sm text-ink-soft">{t.alwaysOn}</span>
          </div>
          <div className="flex items-start justify-between gap-4 border-b border-line py-4">
            <div>
              <label htmlFor={mapId} className="font-semibold">{t.mapTitle}</label>
              <p className="text-sm text-ink-soft">{t.mapText}</p>
            </div>
            <input
              id={mapId}
              type="checkbox"
              role="switch"
              checked={map}
              onChange={(e) => { setMap(e.target.checked); setSaved(false); }}
              className="mt-1 size-6 shrink-0 accent-wine"
            />
          </div>
        </fieldset>
        <p className="text-sm text-ink-soft">{t.noTracking}</p>

        {/* Accept and reject are equally prominent – no dark patterns */}
        <div className="grid gap-3 sm:grid-cols-2">
          <button type="button" className="btn btn-ghost" onClick={() => commit(false)}>{t.rejectAll}</button>
          <button type="button" className="btn btn-ghost" onClick={() => commit(true)}>{t.acceptAll}</button>
          <button type="button" className="btn btn-primary sm:col-span-2" onClick={() => commit(map)}>{t.save}</button>
        </div>
        <p role="status" className="min-h-6 text-sm text-ok">{saved ? t.saved : ""}</p>
      </div>
    </dialog>
  );
}
