"use client";

import { openPrivacySettings } from "@/lib/consent";

export function PrivacySettingsButton({ label, className = "" }: { label: string; className?: string }) {
  return (
    <button
      type="button"
      onClick={openPrivacySettings}
      className={`inline-flex min-h-11 items-center text-left hover:underline ${className}`}
    >
      {label}
    </button>
  );
}
