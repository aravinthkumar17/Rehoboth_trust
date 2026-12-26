"use client";

import { useEffect, useRef, useState } from "react";
import Image, { type ImageProps } from "next/image";
import { PhotoPlaceholder } from "@/components/common/photo-placeholder";
import { cn } from "@/lib/utils";

type SafeImageProps = Omit<ImageProps, "src" | "onError"> & {
  src?: string;
  /** Caption shown on the branded placeholder if src is missing or fails to load. */
  placeholderLabel: string;
  placeholderTone?: "navy" | "gold" | "cream";
  /** Hide the placeholder's own icon+caption — set false when real heading
   * text is already overlaid on top of it (e.g. PageHero). */
  placeholderShowCaption?: boolean;
  className?: string;
};

/**
 * next/image wrapper that shows a branded placeholder instead of a broken
 * image icon when `src` is missing or fails to load (the old site's photos,
 * used as temporary stand-ins, are not guaranteed to still exist).
 */
export function SafeImage({
  src,
  alt,
  placeholderLabel,
  placeholderTone = "navy",
  placeholderShowCaption = true,
  className,
  fill,
  ...props
}: SafeImageProps) {
  const [failed, setFailed] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const imgRef = useRef<HTMLImageElement>(null);

  // Covers the image already being loaded (e.g. from cache) by the time
  // React hydrates and attaches onLoad below — that "load" event fires once,
  // before hydration, and would otherwise never be seen.
  useEffect(() => {
    if (imgRef.current?.complete) setLoaded(true);
  }, [src]);

  if (!src || failed) {
    return (
      <PhotoPlaceholder
        caption={placeholderLabel}
        tone={placeholderTone}
        showCaption={placeholderShowCaption}
        className={cn(fill && "absolute inset-0 aspect-auto", className)}
      />
    );
  }

  return (
    <Image
      ref={imgRef}
      src={src}
      alt={alt}
      fill={fill}
      className={cn(
        "transition-opacity duration-500 ease-out",
        loaded ? "opacity-100" : "opacity-0",
        className
      )}
      onLoad={() => setLoaded(true)}
      onError={() => setFailed(true)}
      {...props}
    />
  );
}
