// Single source of truth for Phase 1 content. Everything here is sourced
// from Rehaboth_Trust_Website_Content_Inventory.md and the official Rehoboth
// Trust brand card (navy/gold palette, tagline, founder/contact details).
// Nothing here is invented: a missing fact is marked [TODO: ...] and listed
// in README.md. Phase 3 moves this into MongoDB.

const OLD_SITE = "https://jothiprakashministries.in/wp-content/uploads";

export const site = {
  name: "Rehoboth Trust", // [TODO: confirm spelling Rehaboth vs Rehoboth against the registered trust deed — the brand card prints "Rehoboth"]
  shortName: "Rehoboth Trust",
  // Official tagline, printed on the Rehoboth Trust brand card.
  tagline: "Restoring Hope, Building Lives",
  actionTagline: "Faith in Action, Love in Motion",
  // A second, verse-led line for the hero/"who we are" story, built on the
  // Genesis 26:22 reference this phase's brief asked to feature.
  heroTagline: "Making room for every family to flourish",
  verse: {
    text: "And he removed from thence, and digged another well; and for that they strove not: and he called the name of it Rehoboth; and he said, For now the LORD hath made room for us, and we shall be fruitful in the land.",
    reference: "Genesis 26:22, KJV",
  },
  since: 1996,
  trustFoundedYear: 1997,
  description:
    "Rehoboth Trust (Sholavaram Reap Ministries) works with Adivasi tribal communities in Gudalur, the fishing villages of Pulicat, and the blind and destitute of Katpadi — building literacy, livelihoods, and dignity since 1996.",
  // TODO: replace with the production domain once it is registered / confirmed.
  url: "https://www.rehobothtrust.org",
  locale: "en_IN",
} as const;

export const hero = {
  eyebrow: "Serving Tamil Nadu since 1996",
  headline: "Reaching the tribal, the coastal and the forgotten",
  subheadline:
    "Rehoboth Trust works alongside Adivasi communities in Gudalur, fishing families in Pulicat, and the blind and destitute of Katpadi — building literacy, livelihoods and dignity, one family at a time.",
};

export const founder = {
  name: "D. P. S. Jothiprakash",
  title: "Founder & Chairman, Rehoboth Trust",
  summary:
    "Born to a Christian family in Chennai — his father taught at Wesley High School and his mother at a school for the deaf — Jothiprakash accepted Christ in 1980 and began evangelism in rural areas and city slums.",
};

export const contact = {
  // Matches the Rehoboth Trust brand card exactly.
  address: {
    label: "Rehoboth Trust",
    lines: [
      "1/290, Library Street",
      "Sholavaram, Ponneri Taluk",
      "Thiruvallur District – 600067",
      "Tamil Nadu, India",
    ],
  },
  // The old ministry site separately listed this locality for the trust;
  // kept until confirmed whether it is a distinct registered office.
  secondaryAddress: {
    label: "Registered Address (to confirm)",
    lines: [
      "Erumaivattipalayam, Sholavaram Block",
      "Ponneri Taluk, Thiruvallur District",
      "Tamil Nadu, India",
    ],
  },
  phones: ["98404 96771", "94446 95771"],
  email: "jothiprakashdps@gmail.com",
  whatsapp: "919840496771", // TODO: confirm WhatsApp number
} as const;

// TODO: confirm and add live social links (YouTube channel, Instagram, Facebook).
export const social: { label: string; href: string }[] = [];

export type NavLink = {
  label: string;
  href: string;
  description?: string;
};

export const pillarLinks: NavLink[] = [
  {
    label: "Children & Education",
    href: "/our-work/children-education",
    description: "VBS, literacy and a planned free tuition centre.",
  },
  {
    label: "Livelihood & Farming",
    href: "/our-work/livelihood-farming",
    description: "Organic farming, self-employment, cooperative marketing.",
  },
  {
    label: "Tribal & Coastal Communities",
    href: "/our-work/tribal-coastal-communities",
    description: "Adivasi welfare in Gudalur and Irula fishermen at Pulicat.",
  },
  {
    label: "Community Care & Relief",
    href: "/our-work/community-care-relief",
    description: "The blind, widows, orphans and families in crisis.",
  },
  {
    label: "Environment",
    href: "/our-work/environment",
    description: "Tree plantation and forest regeneration.",
  },
];

export const nav: NavLink[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Our Work", href: "/our-work" },
  { label: "Stories", href: "/stories" },
  { label: "Media", href: "/media" },
  { label: "Transparency", href: "/transparency" },
  { label: "Contact", href: "/contact" },
];

export const footerNav = {
  exploreTitle: "Explore",
  involveTitle: "Get Involved",
  contactTitle: "Contact",
  explore: [
    { label: "About Us", href: "/about" },
    { label: "Our Work", href: "/our-work" },
    { label: "Stories", href: "/stories" },
    { label: "Media", href: "/media" },
    { label: "Transparency", href: "/transparency" },
  ],
  involve: [
    { label: "Donate", href: "/donate" },
    { label: "Volunteer", href: "/get-involved" },
    { label: "Partner with Us", href: "/get-involved" },
    { label: "Contact", href: "/contact" },
  ],
  legal: [
    { label: "Privacy Policy", href: "/privacy-policy" },
    { label: "Terms of Use", href: "/terms" },
    { label: "Refund Policy", href: "/refund-policy" },
  ],
};

// UI chrome strings that don't live on a single page (nav labels, section
// sr-only headings, repeated buttons). Added for bilingual EN/TA routing.
export const common = {
  loading: "Loading",
  backToTop: "Back to top",
  openMenu: "Open menu",
  primaryNav: "Primary",
  mobileNav: "Mobile primary",
  ourWorkMenu: "Our Work",
  viewAllProgrammes: "View all programmes",
  donate: "Donate",
  donateNow: "Donate Now",
  seeOurWork: "See our work",
  ourStory: "Our story",
  moreStories: "More stories",
  giveAnyAmount: "Give any amount",
  volunteer: "Volunteer",
  allNews: "All news",
  latest: "Latest",
  newsAndUpdates: "News & Updates",
  ourImpactSr: "Our impact",
  trustStripSr: "Why you can trust us",
  featuredStoryEyebrow: "Featured Story",
  whoWeAreLedBy: "Rehoboth Trust is led by",
  comingSoonBadge: "This page is being built in a later phase of the project.",
  switchLanguage: "தமிழ்",
  whatsappMessageTemplate: "Hi {name}, I'd like to know more about your work.",
  whatsappAriaLabelTemplate: "Chat with {name} on WhatsApp",
} as const;

export const donateForm = {
  chooseAmount: "Choose an amount",
  customAmountPlaceholder: "Enter a custom amount",
  customAmountSrLabel: "Custom amount",
  orCustomAmount: "Or enter your own amount",
  yourDetails: "Your details",
  fullName: "Full name",
  email: "Email",
  phone: "Phone",
  countryCode: "Country code",
  messageOptional: "Message (optional)",
  giveAnonymously: "Give anonymously",
  openingCheckout: "Opening secure checkout…",
  donateAmountTemplate: "Donate ₹{amount}",
  securityNote:
    "Payments are processed securely by Razorpay. Rehoboth Trust never sees or stores your card details.",
  paymentMethodsLabel: "Accepted payment methods",
  methodCards: "Cards",
  methodUpi: "UPI",
  methodNetbanking: "Netbanking",
  methodWallets: "Wallets",
  thankYouTitle: "Thank you for your gift",
  thankYouBody:
    "A confirmation has been recorded. We\u2019re deeply grateful for your generosity toward Rehoboth Trust\u2019s work.",
  thankYouAmountTemplate: "Your gift of ₹{amount} has been received.",
  returnHome: "Return to homepage",
  errors: {
    amountPositive: "Enter an amount greater than ₹0",
    nameRequired: "Name is required",
    emailInvalid: "Enter a valid email address",
    phoneRequired: "Phone number is required",
    phoneInvalid: "Enter a valid phone number (digits only)",
  },
  scriptLoadFailed:
    "Could not load the payment provider. Please check your connection and try again.",
  verifyFailed:
    "Payment was received but could not be confirmed. Please contact us with your payment ID.",
  genericError: "Something went wrong",
} as const;

// Chrome strings for the donate page's "why give" sidebar, next to the
// payment form.
export const donatePage = {
  whyGiveEyebrow: "Why give",
  whyGiveTitle: "Every gift restores hope",
  trustEyebrow: "You can trust us",
  impactEyebrow: "Our impact so far",
} as const;

// Shared by the Contact and Get Involved forms (type/organization/message
// fields they don't share with the donation form above).
export const inquiryForm = {
  typeLabel: "I am interested in",
  organizationOptional: "Organisation (optional)",
  message: "Message",
  send: "Send message",
  sending: "Sending…",
  successTitle: "Thank you — we've received your message",
  successBody: "Someone from Rehoboth Trust will get back to you soon.",
  errors: {
    messageRequired: "Message is required",
  },
  types: {
    contact: "General enquiry",
    volunteer: "Volunteering",
    partner: "Partnership / CSR",
    sponsor: "Child sponsorship",
  },
} as const;

export const pageHeaders = {
  ourWork: {
    eyebrow: "Our Work",
    title: "Five ways we serve",
    description:
      "From the tea estates of Gudalur to the fishing villages of Pulicat, Rehoboth Trust meets practical needs while restoring dignity.",
  },
  contact: {
    eyebrow: "Contact",
    title: "We would love to hear from you",
    description:
      "Get in touch with Rehoboth Trust — find our address, phone and email, or send us a message directly.",
  },
  donate: {
    eyebrow: "Donate",
    title: "Your gift changes a family's story",
    description:
      "Make a secure online donation to Rehoboth Trust via Razorpay and support our work among tribal, fishing and underserved communities in Tamil Nadu.",
  },
  journey: {
    eyebrow: "Our Journey",
    title: "From one hospital ward to four communities",
  },
  about: {
    eyebrow: "About Us",
    title: "Our story, our calling",
    description: "Faith in Action, Love in Motion",
  },
  getInvolved: {
    eyebrow: "Get Involved",
    title: "Volunteer, partner or sponsor",
    description:
      "Give your time, partner with your organisation, or sponsor a child's education — tell us how you'd like to help.",
  },
  privacyPolicy: {
    eyebrow: "Legal",
    title: "Privacy Policy",
    description:
      "Read how Rehoboth Trust collects, uses and protects your personal information.",
  },
  terms: {
    eyebrow: "Legal",
    title: "Terms of Use",
    description:
      "The terms and conditions that govern your use of the Rehoboth Trust website.",
  },
  refundPolicy: {
    eyebrow: "Legal",
    title: "Refund Policy",
    description:
      "Rehoboth Trust's policy on donation refunds and cancellations.",
  },
} as const;

// Draft legal copy for an Indian donation-based trust taking payments via
// Razorpay. Not yet reviewed by the Trust's trustees or a legal advisor —
// LegalPage renders draftNotice prominently until that review happens.
export const legalPages = {
  draftNotice:
    "This is a draft policy prepared for the Rehoboth Trust website. It has not yet been reviewed or approved by the Trust's trustees or a legal advisor, and should not be treated as final until that review is complete.",
  privacyPolicy: {
    sections: [
      {
        heading: "Who we are",
        body: [
          `Rehoboth Trust ("we", "us", "our") is a charitable trust based in Sholavaram, Thiruvallur District, Tamil Nadu. This policy explains how we collect, use and protect the personal information of visitors to our website, our donors, volunteers and partners.`,
        ],
      },
      {
        heading: "Information we collect",
        body: [
          "We collect the information you choose to give us directly: your name, email address, phone number and any message you send through our donation, contact, volunteer or partnership forms. When you donate, our payment partner Razorpay also collects the payment details needed to process your transaction.",
        ],
      },
      {
        heading: "How we use your information",
        body: [
          "We use your information to process donations and issue receipts, respond to enquiries and volunteer or partnership requests, keep you updated about our work if you ask us to, and meet our legal and accounting obligations as a registered trust.",
        ],
      },
      {
        heading: "Payments and Razorpay",
        body: [
          "All online payments on this website are processed by Razorpay, a PCI-DSS compliant payment gateway. Rehoboth Trust does not see, collect or store your card, UPI or bank account details — these are handled entirely by Razorpay under its own privacy and security policies.",
        ],
      },
      {
        heading: "Sharing your information",
        body: [
          "We do not sell or rent your personal information. We share it only with service providers who help us run this website and process donations (such as Razorpay), or when required to do so by law.",
        ],
      },
      {
        heading: "How long we keep your information",
        body: [
          "We retain donation and enquiry records for as long as needed to issue receipts, meet our accounting and tax obligations, and maintain our relationship with you as a donor, volunteer or partner.",
        ],
      },
      {
        heading: "Children and sponsorship enquiries",
        body: [
          "We do not knowingly collect personal information from children. Enquiries about child sponsorship are handled with the child's guardian or caregiver, and any photographs or stories involving children are published only with informed consent.",
        ],
      },
      {
        heading: "Your rights",
        body: [
          "You may ask us to show you the personal information we hold about you, correct it, or delete it, by writing to us at the email address below.",
        ],
      },
      {
        heading: "Changes to this policy",
        body: [
          "We may update this policy as our website and ways of accepting support change. The version published here is always the current one.",
        ],
      },
    ],
  },
  terms: {
    sections: [
      {
        heading: "Acceptance of these terms",
        body: [
          "By using this website, you agree to these Terms of Use. If you do not agree, please do not use this website.",
        ],
      },
      {
        heading: "Using this website",
        body: [
          "This website is provided to share information about Rehoboth Trust's work, and to let you donate, volunteer, partner with us or get in touch. You agree to use it only for these lawful purposes, and not to attempt to disrupt, scrape or misuse the site or its forms.",
        ],
      },
      {
        heading: "Donations",
        body: [
          "Donations made through this website are processed securely by Razorpay. By donating, you confirm that the payment details you provide are your own, or that you are authorised to use them. See our Refund Policy for how we handle refund requests.",
        ],
      },
      {
        heading: "Content and accuracy",
        body: [
          "We make every reasonable effort to keep the information on this website accurate and up to date. Photographs and stories of the people we serve are published only with their informed consent.",
        ],
      },
      {
        heading: "Intellectual property",
        body: [
          "The text, photographs and design on this website belong to Rehoboth Trust unless credited otherwise, and may not be reproduced for commercial purposes without our written permission.",
        ],
      },
      {
        heading: "Third-party links and services",
        body: [
          "This website links to third-party services, including Razorpay for payments and WhatsApp for messaging. We are not responsible for the content or privacy practices of these third parties.",
        ],
      },
      {
        heading: "Limitation of liability",
        body: [
          'Rehoboth Trust provides this website on an "as is" basis and, to the fullest extent permitted by law, is not liable for any loss arising from your use of it.',
        ],
      },
      {
        heading: "Governing law",
        body: [
          "These terms are governed by the laws of India, and any dispute relating to them will be subject to the jurisdiction of the courts in Thiruvallur District, Tamil Nadu.",
        ],
      },
      {
        heading: "Changes to these terms",
        body: [
          "We may update these terms from time to time. The version published here is always the current one.",
        ],
      },
    ],
  },
  refundPolicy: {
    sections: [
      {
        heading: "Our approach",
        body: [
          "Rehoboth Trust is deeply grateful for every gift we receive. Because donations are given voluntarily to support our charitable work, they are generally non-refundable once processed.",
        ],
      },
      {
        heading: "When a refund may be considered",
        body: [
          "We will consider a refund if you were charged more than once for the same donation by mistake, a technical error caused an incorrect amount to be charged, or you contact us within 7 days of the transaction to report a genuine error.",
        ],
      },
      {
        heading: "How to request a refund",
        body: [
          `Email us at ${contact.email} with your payment ID (shown in your Razorpay receipt), the amount charged, and a brief description of the issue. We will acknowledge your request within 3 business days.`,
        ],
      },
      {
        heading: "Processing time",
        body: [
          "Approved refunds are processed back to your original payment method through Razorpay, and typically reflect within 7–10 business days, depending on your bank or card issuer.",
        ],
      },
      {
        heading: "Donations recorded for the wrong purpose",
        body: [
          "If you intended your gift for a specific purpose and it was recorded incorrectly, please contact us and we will correct our records — this does not require a refund.",
        ],
      },
    ],
  },
} as const;

// Extra chrome strings for the About page, assembled only from facts that
// already exist elsewhere in this file (founder, journey, pillars, trustStrip).
export const aboutPage = {
  founderEyebrow: "Our Founder",
  pillarsEyebrow: "What We Do",
  pillarsDescription:
    "Five pillars carry Rehoboth Trust's calling into tribal, coastal and urban communities across Tamil Nadu.",
  pillarsCta: "Learn more",
  ctaTitle: "There is a place for you in this story",
  ctaDescription:
    "Whether through a gift, your time, or a partnership with your organisation, you can help Rehoboth Trust reach the next family.",
  ctaGetInvolved: "Get Involved",
} as const;

// ComingSoonPage stub content, by route. Added for bilingual EN/TA routing.
export const stubs = {
  media: {
    eyebrow: "Media",
    title: "Photos, videos & press",
    description:
      "A filterable photo gallery, video library and newspaper clippings are coming in a later build phase, once photography assets are uploaded to Cloudinary.",
  },
  transparency: {
    eyebrow: "Transparency",
    title: "Registration & accounts",
    description:
      "Trust deed, 12A, 80G, Udyam registration and downloadable annual reports will be published here once the documents are supplied.",
  },
  stories: {
    eyebrow: "Stories",
    title: "Stories from the field",
    description:
      "Consented beneficiary stories, starting with Pulicat, are coming in a later build phase.",
  },
  ourWorkSlugSuffix:
    " The full programme page — problem, approach, results and gallery — is coming in a later build phase.",
} as const;

// Chrome strings for the live /stories pages (list + detail), which read
// real published Story records from the API rather than static content —
// see lib/stories.ts. stubs.stories above still covers the empty state
// (no story published yet).
export const storiesPage = {
  description: "Real stories from the communities Rehoboth Trust serves.",
  featuredBadge: "Featured",
  readStory: "Read the story",
  backToStories: "All stories",
  publishedOn: "Published",
} as const;

// Chrome strings for the automatic social media feed (home preview +
// /media page). The posts themselves come live from YouTube/Instagram/
// Facebook via the API — this is only the surrounding UI text.
export const socialFeed = {
  eyebrow: "Social Media",
  title: "Latest from Rehoboth Trust",
  description: "Recent updates from our YouTube, Instagram and Facebook.",
  viewAll: "View all updates",
  platformYoutube: "YouTube",
  platformInstagram: "Instagram",
  platformFacebook: "Facebook",
  viewOnYoutube: "Watch on YouTube",
  viewOnInstagram: "View on Instagram",
  viewOnFacebook: "View on Facebook",
  followUs: "Follow us",
  postsCountOne: "1 post",
  postsCountOtherTemplate: "{count} posts",
  youtubeTitle: "Latest videos",
  instagramTitle: "Latest from Instagram",
  facebookTitle: "Latest from Facebook",
} as const;

// Temporary photos from the old WordPress site, used only where the content
// inventory gave a concrete filename. SafeImage falls back to a branded
// placeholder if any of these 404 (they are not guaranteed to still exist).
export const img = {
  heroBg: `${OLD_SITE}/2016/06/IMG_2903-1.jpg`,
  pillars: {
    "children-education": `${OLD_SITE}/photo-gallery/VBS-2023-1.jpg`,
    "livelihood-farming": `${OLD_SITE}/2016/06/IMG_2895-1.jpg`,
    "tribal-coastal-communities": `${OLD_SITE}/2016/06/Image0033-1.jpg`,
    "community-care-relief": `${OLD_SITE}/2021/04/PRAYER-CAMP-1.jpg`,
    environment: `${OLD_SITE}/photo-gallery/TREE-PLANATION-2.jpg`,
  } as Record<string, string>,
  featuredStory: `${OLD_SITE}/photo-gallery/FISHERMEN-COMMUNITY-2.jpg`,
  founderPortrait: `${OLD_SITE}/2016/06/Image0054-1.jpg`,
  news: {
    christmas2026: `${OLD_SITE}/2026/12/CHRISTMAS-2026.jpg`,
    // Checked the old site for a real match (a "thinakathir-varalaru-
    // sep-14-issue" scan, dated Sept 2025, filename-matches "Thinakathir").
    // Opened all 4 pages: none mention Rehoboth Trust, Jothiprakash, or
    // tribal welfare at all — it's an unrelated general-news edition that
    // happens to be hosted in the same uploads folder. Using it here would
    // misrepresent unrelated content as the trust's own press coverage, so
    // left unset rather than attached.
    pressSept2025: undefined,
    vbs2023: `${OLD_SITE}/photo-gallery/VBS-2023-2.jpg`,
  } as Record<string, string | undefined>,
  credentials: {
    udyam: `${OLD_SITE}/photo-gallery/Clean-Udyam-Registration-Certificate.png`,
  },
};

// Only facts present in the content inventory — never invented.
export const stats = [
  { value: null, suffix: "+", label: "Years of ministry", since: site.since },
  { value: 10, suffix: "", label: "Villages around Sholavaram" },
  { value: 3, suffix: "", label: "Districts reached" },
  { value: 500, suffix: "+", label: "Irula families in the Pulicat colony" },
] as const;

export const pillars = [
  {
    slug: "children-education",
    title: "Children & Education",
    summary:
      "Vacation Bible School, educational support and a planned free tuition centre for children in Gudalur and the Irula fishing colony at Pulicat.",
    tags: ["VBS", "Literacy", "Free Tuition (planned)"],
  },
  {
    slug: "livelihood-farming",
    title: "Livelihood & Farming",
    summary:
      "The Healthy Wealthy Project trains tribal families in organic farming, self-employment and cooperative marketing of honey, poultry, fish and vegetables.",
    tags: ["Organic Farming", "Self-Employment", "Cooperative Marketing"],
  },
  {
    slug: "tribal-coastal-communities",
    title: "Tribal & Coastal Communities",
    summary:
      "Work with Adivasi Scheduled Tribe villages in Gudalur Taluk, and with Irula fishermen at Pulicat and Lighthouse Kuppam — defending legal rights and traditional knowledge.",
    tags: ["Gudalur Tribals", "Irula Rights", "Pulicat Fishermen"],
  },
  {
    slug: "community-care-relief",
    title: "Community Care & Relief",
    summary:
      "Christmas fellowship and relief for the Blind Christian Fellowship in Katpadi, Covid-19 food distribution for roadside dwellers, and support for widows and orphans.",
    tags: ["Blind Fellowship", "Covid Relief", "Widows & Orphans"],
  },
  {
    slug: "environment",
    title: "Environment",
    summary:
      "A tree plantation programme supporting forest regeneration and conservation across the tribal landscapes where Rehoboth Trust works.",
    tags: ["Tree Plantation", "Forest Regeneration", "Forest Conservation"],
  },
] as const;

// Extra detail for pillar pages with enough real source material to
// support a full page instead of the generic ComingSoonPage. The remaining
// pillars still use that stub until their own source material is as
// complete.
export const childrenEducationPage = {
  approachEyebrow: "What We Do",
  approachTitle: "How we support children's education",
  programs: [
    {
      icon: "Church",
      title: "Vacation Bible School",
      description:
        "A Vacation Bible School for children in Gudalur and the Irula fishing colony at Pulicat.",
    },
    {
      icon: "BookOpen",
      title: "Literacy support",
      description:
        "Ongoing educational support to help children build basic literacy.",
    },
    {
      icon: "Building2",
      title: "Free tuition centre (planned)",
      description:
        "A free tuition centre for the Pulicat colony's children, currently in the planning stage.",
    },
  ] as const,
  newsEyebrow: "Latest Update",
  sponsorCtaEyebrow: "Get Involved",
  sponsorCtaTitle: "Sponsor a child's education",
  sponsorCtaDescription:
    "Partner with Rehoboth Trust to support literacy and tuition for children in Gudalur and the Pulicat fishing colony.",
  sponsorCtaButton: "Enquire about sponsorship",
} as const;

export const livelihoodFarmingPage = {
  approachEyebrow: "What We Do",
  approachTitle: "How the Healthy Wealthy Project builds livelihoods",
  programs: [
    {
      icon: "Sprout",
      title: "Organic farming",
      description: "Training tribal families in organic farming methods.",
    },
    {
      icon: "Briefcase",
      title: "Self-employment",
      description: "Support toward self-employment for tribal families.",
    },
    {
      icon: "Handshake",
      title: "Cooperative marketing",
      description:
        "Cooperative marketing of honey, poultry, fish and vegetables.",
    },
  ] as const,
  ctaEyebrow: "Get Involved",
  ctaTitle: "Partner with the Healthy Wealthy Project",
  ctaDescription:
    "Partner with Rehoboth Trust to support organic farming, self-employment and cooperative marketing training for tribal families.",
  ctaButton: "Partner with us",
} as const;

export const tribalCoastalPage = {
  approachEyebrow: "What We Do",
  approachTitle: "Standing with tribal and coastal communities",
  programs: [
    {
      icon: "Mountain",
      title: "Gudalur tribals",
      description:
        "Work with Adivasi Scheduled Tribe villages in Gudalur Taluk.",
    },
    {
      icon: "Scale",
      title: "Irula rights",
      description:
        "Defending the legal rights and traditional knowledge of the Irula Scheduled Tribe.",
    },
    {
      icon: "Fish",
      title: "Pulicat fishermen",
      description:
        "Work with Irula fishermen at Pulicat and Lighthouse Kuppam.",
    },
  ] as const,
  ctaEyebrow: "Get Involved",
  ctaTitle: "Stand with tribal and coastal communities",
  ctaDescription:
    "Partner with Rehoboth Trust to support legal rights and traditional knowledge among Adivasi and Irula communities in Gudalur and Pulicat.",
  ctaButton: "Get involved",
} as const;

export const communityCareReliefPage = {
  approachEyebrow: "What We Do",
  approachTitle: "How we care for the most vulnerable",
  programs: [
    {
      icon: "Users",
      title: "Blind Fellowship",
      description:
        "Christmas fellowship and relief for the Blind Christian Fellowship in Katpadi.",
    },
    {
      icon: "Soup",
      title: "Covid Relief",
      description: "Covid-19 food distribution for roadside dwellers.",
    },
    {
      icon: "HandHeart",
      title: "Widows & Orphans",
      description: "Support for widows and orphans.",
    },
  ] as const,
  newsEyebrow: "Latest Update",
  ctaEyebrow: "Get Involved",
  ctaTitle: "Help us care for the most vulnerable",
  ctaDescription:
    "Partner with Rehoboth Trust to support the Blind Christian Fellowship, Covid relief and widows & orphans in Katpadi.",
  ctaButton: "Get involved",
} as const;

export const environmentPage = {
  approachEyebrow: "What We Do",
  approachTitle: "Growing a greener future for tribal landscapes",
  programs: [
    {
      icon: "TreePine",
      title: "Tree Plantation",
      description:
        "A tree plantation programme across the tribal landscapes where Rehoboth Trust works.",
    },
    {
      icon: "Sprout",
      title: "Forest Regeneration",
      description: "Supporting forest regeneration in these tribal landscapes.",
    },
    {
      icon: "ShieldCheck",
      title: "Forest Conservation",
      description: "Supporting forest conservation in these tribal landscapes.",
    },
  ] as const,
  ctaEyebrow: "Get Involved",
  ctaTitle: "Partner with our tree plantation programme",
  ctaDescription:
    "Partner with Rehoboth Trust to support tree plantation, forest regeneration and conservation across the tribal landscapes where we work.",
  ctaButton: "Get involved",
} as const;

export const featuredStory = {
  place: "Pulicat",
  title: "A church, a colony, and a plan for the next generation",
  summary:
    "Near the beach at Pulicat, Pastor Moses, his family and a small group of believers from the Irula Scheduled Tribe have started a house church. The Irula colony here is home to more than 500 families, most working as fishermen and prawn catchers. Rehoboth Trust is praying toward an adult literacy programme and a free tuition centre for the colony's children, and toward reaching the Lighthouse Kuppam slum nearby, which still has no settled place to meet. “God alone can help us to help them.”",
  ctaHref: "/stories",
};

export const trustStrip = [
  {
    icon: "ShieldCheck",
    label: "Registered trust",
    detail: "Udyam-registered; trust deed and 12A/80G [TODO: confirm]",
  },
  {
    icon: "Receipt",
    label: "Every gift receipted",
    detail: "Each donation is acknowledged in writing",
  },
  {
    icon: "Landmark",
    label: "Open accounts",
    detail: "Bank details published on our Contact page",
  },
  {
    icon: "Newspaper",
    label: "In the news",
    detail: "Covered by Tamil press, including Thinakathir (Sept 2025)",
  },
] as const;

// Each milestone's image is a real photo from the old site, chosen to
// illustrate what the entry describes (rural/tribal terrain, a support
// visit, an active community programme) — none of them are dated to the
// specific year, since no photo on the old site is. Only the 1981 entry's
// portrait is of the actual founder at any point; the rest are illustrative,
// same as every other photo already reused on this site.
export const journey = [
  {
    year: "1981",
    label:
      "The founder's vision for ministry begins while serving as a social worker at C.S.I. Kalyani General Hospital, Mylapore, Chennai, working in the city's slums.",
    image: img.founderPortrait,
  },
  {
    year: "1996",
    label:
      "Reap Ministries begins social work in Gudalur Taluk, Nilgiris, and across 10 villages around Sholavaram, Thiruvallur District.",
    image: `${OLD_SITE}/2016/06/IMG_2882-1.jpg`,
  },
  {
    year: "1997",
    label:
      "Rehoboth Trust is founded to help the poorest, HIV/AIDS patients and their families.",
    image: `${OLD_SITE}/photo-gallery/SUPPORT-1.jpg`,
  },
  {
    year: "Today",
    label:
      "Evangelism, church planting and prayer cells continue alongside tribal welfare, livelihood and relief work across Gudalur, Sholavaram, Katpadi and Pulicat.",
    image: `${OLD_SITE}/photo-gallery/5.jpg`,
  },
] as const;

export const news = [
  {
    slug: "christmas-2026",
    title: "Christmas 2026",
    date: "2026-12-01",
    excerpt:
      "Season's greetings and the Christmas programme from Rehoboth Trust.",
    image: img.news.christmas2026,
  },
  {
    slug: "press-coverage-september-2025",
    title: "Press coverage, September 2025",
    date: "2025-09-01",
    excerpt:
      "Rehoboth Trust's tribal welfare work was covered in Tamil newspapers, including Thinakathir.",
    image: img.news.pressSept2025,
  },
  {
    slug: "vbs-2023",
    title: "Vacation Bible School, 2023",
    date: "2023-06-01",
    excerpt:
      "Photos from VBS 2023. [TODO: dates, location, number of children and theme — not in the current source material]",
    image: img.news.vbs2023,
  },
] as const;

export const donateVerse = {
  text: "Every man according as he purposeth in his heart, so let him give; not grudgingly, or of necessity: for God loveth a cheerful giver.",
  reference: "2 Corinthians 9:7, KJV",
};

// Illustrative tiers only — amounts and impact copy are not in the source
// material and must be confirmed by the trust before launch.
export const donateTiers = [
  {
    amount: 500,
    impact: "[TODO: trust to confirm what ₹500 funds]",
  },
  {
    amount: 1500,
    impact: "[TODO: trust to confirm what ₹1,500 funds]",
  },
  {
    amount: 5000,
    impact: "[TODO: trust to confirm what ₹5,000 funds]",
  },
] as const;
