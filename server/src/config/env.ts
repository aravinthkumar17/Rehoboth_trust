import "dotenv/config";

function required(name: string, fallback?: string): string {
  const value = process.env[name] ?? fallback;
  if (value === undefined) {
    throw new Error(`Missing required environment variable: ${name}`);
  }
  return value;
}

export const env = {
  nodeEnv: process.env.NODE_ENV ?? "development",
  port: Number(process.env.PORT ?? 4000),
  // Comma-separated allow-list, e.g. "http://localhost:3000,https://rehobothtrust.org".
  clientOrigins: required("CLIENT_ORIGIN", "http://localhost:3000")
    .split(",")
    .map((origin) => origin.trim())
    .filter(Boolean),
  mongodbUri: required("MONGODB_URI"),
  jwtSecret: required("JWT_SECRET"),
  jwtExpiresIn: process.env.JWT_EXPIRES_IN ?? "7d",
  logLevel: process.env.LOG_LEVEL ?? "info",
  // Optional. Set to the shared parent domain (e.g. "rehobothtrust.org.in") when
  // the site and API live on different subdomains, so the Next.js server on the
  // site host can read the admin auth cookie the API sets.
  cookieDomain: process.env.COOKIE_DOMAIN || undefined,
  // Optional: donations return 503 (not a boot-time failure) until these
  // are set, so the rest of the API keeps working without them.
  razorpayKeyId: process.env.RAZORPAY_KEY_ID,
  razorpayKeySecret: process.env.RAZORPAY_KEY_SECRET,
  razorpayWebhookSecret: process.env.RAZORPAY_WEBHOOK_SECRET,
  // Instagram/Facebook access tokens are secrets (unlike the YouTube
  // channel ID, which is admin-editable in SiteSettings since it's public
  // information anyway) — kept server-only, never returned by any API
  // response. Both platforms are optional: the social feed just omits
  // whichever ones aren't configured.
  instagramAccessToken: process.env.INSTAGRAM_ACCESS_TOKEN,
  instagramBusinessAccountId: process.env.INSTAGRAM_BUSINESS_ACCOUNT_ID,
  facebookPageId: process.env.FACEBOOK_PAGE_ID,
  facebookPageAccessToken: process.env.FACEBOOK_PAGE_ACCESS_TOKEN,
  // Cloudinary / email vars are added in later phases once the
  // corresponding integrations exist.
};
