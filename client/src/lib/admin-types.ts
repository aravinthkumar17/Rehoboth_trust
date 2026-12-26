export interface AdminStory {
  _id: string;
  title: string;
  slug: string;
  excerpt: string;
  body: string;
  images: string[];
  location?: string;
  consentObtained: boolean;
  featured: boolean;
  published: boolean;
  publishedAt?: string;
  createdAt: string;
  updatedAt: string;
}

export interface AdminNewsItem {
  _id: string;
  title: string;
  slug: string;
  date: string;
  excerpt: string;
  body: string;
  images: string[];
  published: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface AdminSiteSettingsLocaleContent {
  name: string;
  shortName: string;
  tagline: string;
  actionTagline: string;
  heroTagline: string;
  verseText: string;
  verseReference: string;
  description: string;
  founderName: string;
  founderTitle: string;
  founderSummary: string;
  addressLabel: string;
  secondaryAddressLabel: string;
}

export interface AdminSiteSettings {
  en: AdminSiteSettingsLocaleContent;
  ta: AdminSiteSettingsLocaleContent;
  contact: {
    addressLines: string[];
    secondaryAddressLines: string[];
    phones: string[];
    email: string;
    whatsapp: string;
  };
  social: { label: string; href: string }[];
  bankDetails: {
    accountName: string;
    accountNumber: string;
    ifsc: string;
    bankName: string;
    branch: string;
    upiId: string;
  };
  socialFeed: {
    youtubeChannelId: string;
  };
}

export interface AdminBanner {
  _id: string;
  image: string;
  eyebrow?: string;
  title: string;
  subtitle?: string;
  order: number;
  active: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface AdminInquiry {
  _id: string;
  type: "contact" | "volunteer" | "partner" | "sponsor";
  name: string;
  email: string;
  phone: string;
  organization?: string;
  message: string;
  read: boolean;
  createdAt: string;
}
