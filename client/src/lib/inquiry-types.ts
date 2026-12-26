export const INQUIRY_TYPES = [
  "contact",
  "volunteer",
  "partner",
  "sponsor",
] as const;
export type InquiryType = (typeof INQUIRY_TYPES)[number];
