"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Wrench } from "lucide-react";

export default function SafeImage({
  src,
  alt,
  fill = false,
  width = 800,
  height = 600,
  sizes = "(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw",
  className = "",
  priority = false,
}) {
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setHasError(false);
  }, [src]);

  if (hasError || !src) {
    return (
      <div
        className={`flex h-full w-full flex-col items-center justify-center bg-navy/10 p-6 text-center text-navy ${className}`}
        role="img"
        aria-label={alt}
      >
        <Wrench className="mb-2 h-8 w-8 text-orange" aria-hidden="true" />
        <span className="text-xs font-medium text-ink-muted">{alt}</span>
      </div>
    );
  }

  const isSvg = src.endsWith(".svg");

  if (fill) {
    return (
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        priority={priority}
        unoptimized={isSvg}
        className={className}
        onError={() => setHasError(true)}
      />
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      width={width}
      height={height}
      sizes={sizes}
      priority={priority}
      unoptimized={isSvg}
      className={className}
      onError={() => setHasError(true)}
    />
  );
}
