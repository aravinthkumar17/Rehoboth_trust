import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Don't advertise the framework in response headers.
  poweredByHeader: false,
  images: {
    // Brand assets under /brand are referenced with a `?v=` cache-busting
    // query string (see lib/brand.ts) so a logo swap takes effect without
    // relying on every visitor's browser to revalidate on its own.
    localPatterns: [
      {
        pathname: "/brand/**",
      },
    ],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "res.cloudinary.com",
      },
      {
        // Temporary: the old ministry site's photos, used as best-effort
        // placeholders via SafeImage until real assets are uploaded to
        // Cloudinary. See README "Image assets".
        protocol: "https",
        hostname: "jothiprakashministries.in",
      },
      {
        // Automatic social media feed thumbnails. YouTube rotates across
        // several numbered subdomains (i1/i2/i3/i4.ytimg.com); Instagram/
        // Facebook's CDN hostnames vary per edge node/request.
        protocol: "https",
        hostname: "*.ytimg.com",
      },
      {
        protocol: "https",
        hostname: "*.cdninstagram.com",
      },
      {
        protocol: "https",
        hostname: "*.fbcdn.net",
      },
      {
        // Country flag icons for the phone field's country-code picker
        // (Donate, Contact, Get Involved) — flag emoji don't render as
        // actual flags on Windows, so these are real images instead.
        protocol: "https",
        hostname: "flagcdn.com",
      },
    ],
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
