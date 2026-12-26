import Link from "next/link";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonLinkVariants = cva(
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-full font-semibold transition-colors duration-200 ease-out",
  {
    variants: {
      variant: {
        // Accent is always paired with dark text, never white-on-saffron.
        donate: "bg-gold-500 text-navy-950 hover:bg-gold-400",
        primary: "bg-navy-800 text-cream hover:bg-navy-700",
        outline: "border border-navy-900/20 text-navy-900 hover:bg-navy-900/5",
        ghost: "text-navy-900 hover:bg-navy-900/5",
        "light-on-dark": "border border-cream/30 text-cream hover:bg-cream/10",
      },
      size: {
        sm: "px-4 py-2 text-sm",
        md: "px-5 py-2.5 text-sm",
        lg: "px-6 py-3 text-base",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
    },
  }
);

type ButtonLinkProps = VariantProps<typeof buttonLinkVariants> & {
  href: string;
  className?: string;
  children: React.ReactNode;
};

export function ButtonLink({
  href,
  variant,
  size,
  className,
  children,
  ...props
}: ButtonLinkProps & React.ComponentPropsWithoutRef<"a">) {
  const isExternal = /^https?:\/\//.test(href);

  return (
    <Link
      href={href}
      className={cn(buttonLinkVariants({ variant, size, className }))}
      {...(isExternal ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      {...props}
    >
      {children}
      {isExternal && <span className="sr-only"> (opens in a new tab)</span>}
    </Link>
  );
}
