import "server-only";
import de from "./de";
import en from "./en";
import type { Locale } from "./config";

const dictionaries = { de, en } as const;
export const getDictionary = (locale: Locale) => dictionaries[locale];
