import type { Banner } from "../models/banner.model.js";

const OLD_SITE = "https://jothiprakashministries.in/wp-content/uploads";

// Seeds the home page banner slider the first time it's requested, so the
// feature launches already populated instead of blank. Every image and
// line of text here mirrors real content already on the site (hero +
// pillars in client/src/content/site.ts) — nothing invented. An admin can
// edit, reorder or delete any of these afterwards; this only ever runs
// once, when the banners collection is empty. Every slide shows the same
// fixed Donate Now / See our work buttons (set in Hero, not per-slide), so
// there's no cta field here.
export const DEFAULT_BANNERS: Banner[] = [
  {
    image: `${OLD_SITE}/2016/06/IMG_2903-1.jpg`,
    eyebrow: "Serving Tamil Nadu since 1996",
    title: "Reaching the tribal, the coastal and the forgotten",
    subtitle:
      "Rehoboth Trust works alongside Adivasi communities in Gudalur, fishing families in Pulicat, and the blind and destitute of Katpadi — building literacy, livelihoods and dignity, one family at a time.",
    order: 0,
    active: true,
  },
  {
    image: `${OLD_SITE}/photo-gallery/VBS-2023-1.jpg`,
    eyebrow: "Children & Education",
    title: "Vacation Bible School and a free tuition centre, planned",
    subtitle:
      "Vacation Bible School, educational support and a planned free tuition centre for children in Gudalur and the Irula fishing colony at Pulicat.",
    order: 1,
    active: true,
  },
  {
    image: `${OLD_SITE}/2016/06/IMG_2895-1.jpg`,
    eyebrow: "Livelihood & Farming",
    title: "The Healthy Wealthy Project",
    subtitle:
      "Training tribal families in organic farming, self-employment and cooperative marketing of honey, poultry, fish and vegetables.",
    order: 2,
    active: true,
  },
  {
    image: `${OLD_SITE}/2016/06/Image0033-1.jpg`,
    eyebrow: "Tribal & Coastal Communities",
    title: "Standing with Gudalur's tribals and Pulicat's fishermen",
    subtitle:
      "Work with Adivasi Scheduled Tribe villages in Gudalur Taluk, and with Irula fishermen at Pulicat and Lighthouse Kuppam — defending legal rights and traditional knowledge.",
    order: 3,
    active: true,
  },
  {
    image: `${OLD_SITE}/2021/04/PRAYER-CAMP-1.jpg`,
    eyebrow: "Community Care & Relief",
    title: "Relief and fellowship for those the city overlooks",
    subtitle:
      "Christmas fellowship and relief for the Blind Christian Fellowship in Katpadi, Covid-19 food distribution for roadside dwellers, and support for widows and orphans.",
    order: 4,
    active: true,
  },
  {
    image: `${OLD_SITE}/photo-gallery/TREE-PLANATION-2.jpg`,
    eyebrow: "Environment",
    title: "Planting trees, restoring the land we serve",
    subtitle:
      "A tree plantation programme supporting forest regeneration and conservation across the tribal landscapes where Rehoboth Trust works.",
    order: 5,
    active: true,
  },
];
