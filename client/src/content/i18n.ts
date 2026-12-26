import * as en from "./site";
import * as ta from "./site.ta";
import type { Locale } from "@/i18n/config";

// Widens the `as const` literal types in site.ts (e.g. the literal string
// "Rehoboth Trust") down to their base types (string), so site.ts and
// site.ta.ts — which share the same shape but different literal values —
// both satisfy a single Dictionary type.
type Widen<T> = T extends string
  ? string
  : T extends number
    ? number
    : T extends boolean
      ? boolean
      : T extends undefined
        ? undefined
        : T extends readonly (infer U)[]
          ? readonly Widen<U>[]
          : T extends object
            ? { [K in keyof T]: Widen<T[K]> }
            : T;

export type Dictionary = Widen<typeof en>;

const dictionaries: Record<Locale, Dictionary> = { en, ta };

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale] ?? dictionaries.en;
}
