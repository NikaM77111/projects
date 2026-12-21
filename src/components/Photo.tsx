import Image from "next/image";
import { PHOTOS_RIGHTS_CONFIRMED, photoSrc, photos, type PhotoKey } from "@/content/photos";
import type { Locale } from "@/i18n/config";
import { Placeholder } from "./Placeholder";

/** Renders a licensed photo, or a marked placeholder while rights are unconfirmed. */
export function Photo({
  k, locale, placeholderLabel, className = "", sizes, priority = false,
}: {
  k: PhotoKey; locale: Locale; placeholderLabel: string; className?: string; sizes: string; priority?: boolean;
}) {
  const p = photos[k];
  if (!PHOTOS_RIGHTS_CONFIRMED) {
    return <Placeholder subject={p.alt[locale]} label={placeholderLabel} className={className} />;
  }
  return (
    <div className={`relative overflow-hidden bg-paper-2 ${className}`}>
      <Image src={photoSrc(p)} alt={p.alt[locale]} fill sizes={sizes} priority={priority} className="object-cover" />
    </div>
  );
}
