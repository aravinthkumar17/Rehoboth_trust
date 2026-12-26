import { rateLimit } from "express-rate-limit";

// Generous cap for ordinary browsing/API traffic; mainly a backstop against
// scraping or a misbehaving client, not meant to be hit in normal use.
export const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 300,
  standardHeaders: true,
  legacyHeaders: false,
});

// Login is the most brute-forceable route in the app (no account lockout,
// no CAPTCHA) — a tight per-IP cap is the cheapest real defence.
export const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: "Too many login attempts. Try again later." },
});

// Each hit calls the Razorpay API and writes a Donation row, so this route
// doubles as a cost/abuse surface, not just a brute-force target.
export const donationOrderLimiter = rateLimit({
  windowMs: 60 * 60 * 1000,
  limit: 20,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: "Too many donation attempts. Try again later." },
});

// Public, unauthenticated form (contact / volunteer / partner / sponsor) —
// caps spam and scripted submissions per IP.
export const inquiryLimiter = rateLimit({
  windowMs: 60 * 60 * 1000,
  limit: 10,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: "Too many submissions. Please try again later." },
});
