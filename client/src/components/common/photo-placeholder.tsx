import { cn } from "@/lib/utils";
import { ImageIcon } from "lucide-react";

/**
 * Stand-in for real ministry photography, which has not yet been supplied
 * for this build (see README "Image assets" TODO). Replace with next/image
 * once photos are uploaded to Cloudinary.
 */
export function PhotoPlaceholder({
  caption,
  className,
  tone = "navy",
  showCaption = true,
}: {
  caption: string;
  className?: string;
  tone?: "navy" | "gold" | "cream";
  /** Hide the visible icon+caption — for use behind real heading text
   * (e.g. PageHero), where showing both would be redundant/cluttered. The
   * sr-only note stays either way. */
  showCaption?: boolean;
}) {
  return (
    <div
      className={cn(
        "border-navy-900/10 relative flex aspect-[4/3] w-full flex-col items-center justify-center gap-3 overflow-hidden rounded-2xl border p-6 text-center",
        tone === "navy" &&
          "from-navy-700 via-navy-600 to-navy-800 text-cream bg-gradient-to-br",
        tone === "gold" &&
          "from-gold-400 via-gold-500 to-gold-700 text-navy-950 bg-gradient-to-br",
        tone === "cream" &&
          "from-navy-50 via-cream to-navy-100 text-navy-800 bg-gradient-to-br",
        className
      )}
    >
      {showCaption && (
        <>
          <ImageIcon className="size-8 opacity-70" aria-hidden />
          <p className="text-xs font-medium opacity-80">{caption}</p>
        </>
      )}
      <span className="sr-only">
        Photo placeholder &mdash; real image pending
      </span>
    </div>
  );
}
