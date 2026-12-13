import { useEffect, useState } from "react";
import { Wrench } from "lucide-react";

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
}

export default function SafeImage({
  src,
  alt,
  className = "",
  priority = false,
}: SafeImageProps) {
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

  return (
    <img
      src={src}
      alt={alt}
      loading={priority ? "eager" : "lazy"}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
