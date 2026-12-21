"use client";

import { useSyncExternalStore } from "react";

/**
 * Minimal consent store. Only one optional category exists: external media (OpenStreetMap).
 * Stored in localStorage (no cookie). Version bump invalidates old choices.
 */
import { CONSENT_KEY } from "./consent-key";
export { CONSENT_KEY };
export const CONSENT_VERSION = 1;
const EVENT = "gf-consent-change";

export interface ConsentState {
  v: number;
  externalMedia: boolean;
  /** ISO timestamp of the decision – documents when the choice was made */
  at: string;
}

function read(): ConsentState | null {
  try {
    const raw = window.localStorage.getItem(CONSENT_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<ConsentState>;
    if (parsed.v !== CONSENT_VERSION || typeof parsed.externalMedia !== "boolean") return null;
    return { v: parsed.v, externalMedia: parsed.externalMedia, at: String(parsed.at ?? "") };
  } catch {
    return null;
  }
}

let cache: { raw: string | null; value: ConsentState | null } = { raw: null, value: null };
function snapshot(): ConsentState | null {
  let raw: string | null = null;
  try { raw = window.localStorage.getItem(CONSENT_KEY); } catch { /* storage blocked */ }
  if (raw !== cache.raw) cache = { raw, value: read() };
  return cache.value;
}

function subscribe(cb: () => void) {
  const onStorage = (e: StorageEvent) => { if (e.key === CONSENT_KEY) cb(); };
  window.addEventListener(EVENT, cb);
  window.addEventListener("storage", onStorage);
  return () => { window.removeEventListener(EVENT, cb); window.removeEventListener("storage", onStorage); };
}

export function useConsent(): ConsentState | null {
  return useSyncExternalStore(subscribe, snapshot, () => null);
}

export function saveConsent(externalMedia: boolean) {
  const state: ConsentState = { v: CONSENT_VERSION, externalMedia, at: new Date().toISOString() };
  try { window.localStorage.setItem(CONSENT_KEY, JSON.stringify(state)); } catch { /* ignore */ }
  window.dispatchEvent(new Event(EVENT));
}

export function clearConsent() {
  try { window.localStorage.removeItem(CONSENT_KEY); } catch { /* ignore */ }
  window.dispatchEvent(new Event(EVENT));
}

export const OPEN_SETTINGS_EVENT = "gf-open-privacy-settings";
export function openPrivacySettings() {
  window.dispatchEvent(new Event(OPEN_SETTINGS_EVENT));
}
