import { Globe } from "lucide-react";
import { cn } from "@/lib/utils";

// lucide-react no longer ships trademarked brand icons (Facebook/Instagram/
// YouTube etc.), so every social link uses this generic globe glyph.
const FALLBACK_ICON = Globe;

export function SocialIcons({
  links,
  className,
}: {
  links: readonly { label: string; href: string }[];
  className?: string;
}) {
  if (links.length === 0) return null;

  return (
    <ul className={cn("flex items-center gap-3", className)}>
      {links.map((link) => {
        return (
          <li key={link.href}>
            <a
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-gold-400 flex size-9 items-center justify-center rounded-full border border-current/20 transition-colors"
            >
              <FALLBACK_ICON className="size-4" aria-hidden />
              <span className="sr-only">{link.label} (opens in a new tab)</span>
            </a>
          </li>
        );
      })}
    </ul>
  );
}
