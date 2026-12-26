import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

export function Section({
  children,
  className,
  id,
  tone = "default",
  ariaLabelledBy,
}: {
  children: ReactNode;
  className?: string;
  id?: string;
  tone?: "default" | "muted" | "dark";
  /** Pass the heading id used inside (e.g. from SectionHeading) for a11y. */
  ariaLabelledBy?: string;
}) {
  return (
    <section
      id={id}
      aria-labelledby={ariaLabelledBy}
      className={cn(
        "py-16 sm:py-20 lg:py-28",
        tone === "muted" && "bg-navy-50",
        tone === "dark" && "bg-navy-900 text-cream",
        className
      )}
    >
      <div className="container-site">{children}</div>
    </section>
  );
}
