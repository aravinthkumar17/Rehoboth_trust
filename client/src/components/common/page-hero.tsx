import { SafeImage } from "@/components/common/safe-image";
import { SectionHeading } from "@/components/common/section-heading";

/**
 * Shared banner for every inner page (the home page keeps its own full-screen
 * Hero). Falls back to a branded navy-gradient placeholder via SafeImage when
 * no real photo is given — never invents a photo, same rule as everywhere
 * else in the site.
 */
export function PageHero({
  id,
  eyebrow,
  title,
  description,
  image,
}: {
  id?: string;
  eyebrow: string;
  title: string;
  description?: string;
  image?: string;
}) {
  return (
    <section
      aria-labelledby={id}
      className="relative isolate flex min-h-dvh items-end overflow-hidden pt-28 pb-14 sm:pt-32 sm:pb-16"
    >
      <SafeImage
        src={image}
        alt=""
        placeholderLabel={title}
        placeholderShowCaption={false}
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />
      <div
        aria-hidden
        className="from-navy-950/92 via-navy-950/60 to-navy-950/10 absolute inset-0 bg-gradient-to-t"
      />
      <div className="container-site relative z-10">
        <SectionHeading
          id={id}
          level="h1"
          tone="inverted"
          eyebrow={eyebrow}
          title={title}
          description={description}
        />
      </div>
    </section>
  );
}
