import type { SiteSettings } from "../models/site-settings.model.js";

// Mirrors client/src/content/site.ts and site.ta.ts exactly, so the first
// GET /settings (before any admin edit) returns today's live copy with no
// behaviour change. Bank details are a genuine content gap (never published
// anywhere before) so they default to empty strings.
export const DEFAULT_SITE_SETTINGS: SiteSettings = {
  en: {
    name: "Rehoboth Trust",
    shortName: "Rehoboth Trust",
    tagline: "Restoring Hope, Building Lives",
    actionTagline: "Faith in Action, Love in Motion",
    heroTagline: "Making room for every family to flourish",
    verseText:
      "And he removed from thence, and digged another well; and for that they strove not: and he called the name of it Rehoboth; and he said, For now the LORD hath made room for us, and we shall be fruitful in the land.",
    verseReference: "Genesis 26:22, KJV",
    description:
      "Rehoboth Trust (Sholavaram Reap Ministries) works with Adivasi tribal communities in Gudalur, the fishing villages of Pulicat, and the blind and destitute of Katpadi — building literacy, livelihoods, and dignity since 1996.",
    founderName: "D. P. S. Jothiprakash",
    founderTitle: "Founder & Chairman, Rehoboth Trust",
    founderSummary:
      "Born to a Christian family in Chennai — his father taught at Wesley High School and his mother at a school for the deaf — Jothiprakash accepted Christ in 1980 and began evangelism in rural areas and city slums.",
    addressLabel: "Rehoboth Trust",
    secondaryAddressLabel: "Registered Address (to confirm)",
  },
  ta: {
    name: "ரெஹோபோத் டிரஸ்ட்",
    shortName: "ரெஹோபோத் டிரஸ்ட்",
    tagline: "நம்பிக்கையை மீட்டெடுத்தல், வாழ்வுகளைக் கட்டியெழுப்புதல்",
    actionTagline: "செயலில் விசுவாசம், இயக்கத்தில் அன்பு",
    heroTagline: "ஒவ்வொரு குடும்பமும் செழிக்க இடம் அளித்தல்",
    verseText:
      "அவன் அவ்விடத்தைவிட்டுப் புறப்பட்டுப்போய், வேறொரு கிணற்றை வெட்டினான்; அதினிமித்தம் அவர்கள் வழக்காடவில்லை; ஆகையால் அவன் அதற்கு ரெகொபோத் என்று பேரிட்டான்; இப்பொழுது கர்த்தர் நமக்கு இடமுண்டாக்கி, இந்தத் தேசத்திலே நம்மைப் பலுகப்பண்ணுவார் என்றான்.",
    verseReference: "ஆதியாகமம் 26:22",
    description:
      "ரெஹோபோத் டிரஸ்ட் (ஷோலவரம் ரீப் மினிஸ்ட்ரீஸ்) குடலூர் பகுதியின் பழங்குடி சமூகங்கள், புளிகாட் மீனவக் கிராமங்கள், கற்பாடியில் உள்ள பார்வையற்றோர் மற்றும் ஏழைகளுடன் இணைந்து, 1996 முதல் கல்வியறிவு, வாழ்வாதாரம் மற்றும் மனித கண்ணியத்தை வளர்த்து வருகிறது.",
    founderName: "டி.பி.எஸ். ஜோதிப்ரகாஷ்",
    founderTitle: "நிறுவனர் & தலைவர், ரெஹோபோத் டிரஸ்ட்",
    founderSummary:
      "சென்னையில் ஒரு கிறிஸ்தவக் குடும்பத்தில் பிறந்த ஜோதிப்ரகாஷ் — அவரது தந்தை வெஸ்லி உயர்நிலைப் பள்ளியிலும், தாயார் காது கேளாதோர் பள்ளியிலும் கற்பித்தனர் — 1980-ல் கிறிஸ்துவை ஏற்றுக்கொண்டு, கிராமப்புறங்களிலும் நகர்ப்புற சேரிகளிலும் நற்செய்தி ஊழியத்தைத் தொடங்கினார்.",
    addressLabel: "ரெஹோபோத் டிரஸ்ட்",
    secondaryAddressLabel: "பதிவு செய்யப்பட்ட முகவரி (உறுதிப்படுத்த வேண்டும்)",
  },
  contact: {
    addressLines: [
      "1/290, Library Street",
      "Sholavaram, Ponneri Taluk",
      "Thiruvallur District – 600067",
      "Tamil Nadu, India",
    ],
    secondaryAddressLines: [
      "Erumaivattipalayam, Sholavaram Block",
      "Ponneri Taluk, Thiruvallur District",
      "Tamil Nadu, India",
    ],
    phones: ["98404 96771", "94446 95771"],
    email: "jothiprakashdps@gmail.com",
    whatsapp: "919840496771",
  },
  social: [],
  bankDetails: {
    accountName: "",
    accountNumber: "",
    ifsc: "",
    bankName: "",
    branch: "",
    upiId: "",
  },
  socialFeed: {
    youtubeChannelId: "",
  },
};
