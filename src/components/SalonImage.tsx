"use client";

import { useState } from "react";
import Image from "next/image";

interface SalonImageProps {
  src: string;
  alt: string;
  fill?: boolean;
  sizes?: string;
  priority?: boolean;
  className?: string;
  aspectClass?: string;
  overlay?: boolean;
  zoom?: boolean;
  label?: string;
}

/**
 * Premium image wrapper with:
 * - Shimmer loading placeholder
 * - Hover zoom animation
 * - Optional gold overlay on hover
 * - Optional caption label
 */
export default function SalonImage({
  src,
  alt,
  fill = false,
  sizes = "(max-width: 768px) 100vw, 50vw",
  priority = false,
  className = "",
  aspectClass = "aspect-[4/3]",
  overlay = true,
  zoom = true,
  label,
}: SalonImageProps) {
  const [loaded, setLoaded] = useState(false);

  return (
    <div className={`img-wrap ${aspectClass} bg-rich group`}>
      {/* Shimmer while loading */}
      {!loaded && (
        <div className="absolute inset-0 shimmer z-[1]" />
      )}

      {fill ? (
        <Image
          src={src}
          alt={alt}
          fill
          unoptimized
          priority={priority}
          sizes={sizes}
          onLoad={() => setLoaded(true)}
          className={`object-cover transition-all duration-700 ${
            zoom ? "group-hover:scale-[1.06]" : ""
          } ${loaded ? "opacity-100" : "opacity-0"} ${className}`}
        />
      ) : (
        <Image
          src={src}
          alt={alt}
          width={1200}
          height={800}
          unoptimized
          priority={priority}
          sizes={sizes}
          onLoad={() => setLoaded(true)}
          className={`w-full h-full object-cover transition-all duration-700 ${
            zoom ? "group-hover:scale-[1.06]" : ""
          } ${loaded ? "opacity-100" : "opacity-0"} ${className}`}
        />
      )}

      {/* Gold hover overlay */}
      {overlay && (
        <div className="absolute inset-0 bg-gradient-to-t from-luxury/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-[2] pointer-events-none" />
      )}

      {/* Caption label */}
      {label && (
        <div className="absolute bottom-0 left-0 right-0 px-4 py-4 translate-y-full group-hover:translate-y-0 transition-transform duration-500 z-[3]"
          style={{ background: "linear-gradient(to top, rgba(8,8,8,0.85) 0%, transparent 100%)" }}
        >
          <div className="flex items-center gap-2.5">
            <span className="block w-5 h-px bg-gold/70 shrink-0" />
            <p className="text-ivory/95 font-cormorant text-[1rem] tracking-[0.05em]">{label}</p>
          </div>
        </div>
      )}
    </div>
  );
}
