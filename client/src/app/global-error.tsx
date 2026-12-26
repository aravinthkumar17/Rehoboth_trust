"use client";

import { useEffect } from "react";

// Only fires if the root layout itself throws, which is why this can't lean
// on globals.css, providers or shared components the way app/[locale]/error.tsx
// does — Next renders this in place of the whole document, so it supplies
// its own <html>/<body> and inline styles.
export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <html lang="en">
      <body
        style={{
          margin: 0,
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#f7f8fb",
          color: "#0a1630",
          fontFamily:
            "ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, sans-serif",
          textAlign: "center",
          padding: "2rem",
        }}
      >
        <div style={{ maxWidth: 480 }}>
          <p
            style={{
              color: "#cb9a16",
              fontSize: "0.875rem",
              fontWeight: 600,
              letterSpacing: "0.05em",
              textTransform: "uppercase",
              margin: 0,
            }}
          >
            Something went wrong
          </p>
          <h1
            style={{
              fontSize: "1.75rem",
              fontWeight: 700,
              margin: "0.75rem 0",
            }}
          >
            Rehoboth Trust is temporarily unavailable
          </h1>
          <p
            style={{ fontSize: "1rem", lineHeight: 1.6, margin: "0 0 1.5rem" }}
          >
            Please try again in a moment.
          </p>
          <button
            type="button"
            onClick={reset}
            style={{
              backgroundColor: "#0a1630",
              color: "#f7f8fb",
              border: "none",
              borderRadius: 9999,
              padding: "0.625rem 1.5rem",
              fontSize: "0.875rem",
              fontWeight: 600,
              cursor: "pointer",
            }}
          >
            Try again
          </button>
        </div>
      </body>
    </html>
  );
}
