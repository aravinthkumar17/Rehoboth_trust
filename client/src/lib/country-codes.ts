// A short, practical list for an India-based trust that also hears from
// NRI donors/volunteers — not every country in the world, just the ones
// likely to actually show up here. India is first and the form default.
export const COUNTRY_CODES = [
  { value: "+91", iso: "in", label: "India (+91)" },
  { value: "+1", iso: "us", label: "USA / Canada (+1)" },
  { value: "+44", iso: "gb", label: "United Kingdom (+44)" },
  { value: "+971", iso: "ae", label: "UAE (+971)" },
  { value: "+966", iso: "sa", label: "Saudi Arabia (+966)" },
  { value: "+974", iso: "qa", label: "Qatar (+974)" },
  { value: "+65", iso: "sg", label: "Singapore (+65)" },
  { value: "+61", iso: "au", label: "Australia (+61)" },
] as const;

export const DEFAULT_COUNTRY_CODE = COUNTRY_CODES[0].value;

// Flag emoji don't render as actual flags on Windows (Segoe UI Emoji shows
// the two-letter code instead), so these use real flag images from
// flagcdn.com (a free, public, no-API-key flag CDN) instead.
export function flagImageUrl(iso: string): string {
  return `https://flagcdn.com/${iso}.svg`;
}
