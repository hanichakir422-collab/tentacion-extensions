"use client";

import { useRef, useState, useCallback } from "react";
import Image from "next/image";

interface Props {
  before: string;
  after: string;
  beforeLabel?: string;
  afterLabel?: string;
  altBefore?: string;
  altAfter?: string;
  aspectClass?: string;
}

export default function BeforeAfterSlider({
  before,
  after,
  beforeLabel = "Antes",
  afterLabel = "Después",
  altBefore = "Antes de extensiones",
  altAfter = "Después de extensiones",
  aspectClass = "aspect-[4/5] lg:aspect-[16/9]",
}: Props) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState(45);
  const [active, setActive] = useState(false);

  const update = useCallback((clientX: number) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setPosition(Math.min(Math.max(pct, 3), 97));
  }, []);

  return (
    <div
      ref={containerRef}
      className={`relative overflow-hidden select-none cursor-ew-resize ${aspectClass}`}
      onPointerDown={(e) => {
        e.currentTarget.setPointerCapture(e.pointerId);
        setActive(true);
        update(e.clientX);
      }}
      onPointerMove={(e) => { if (active) update(e.clientX); }}
      onPointerUp={() => setActive(false)}
      onPointerCancel={() => setActive(false)}
    >
      {/* After image — base layer */}
      <Image
        src={after}
        alt={altAfter}
        fill
        unoptimized
        className="object-cover pointer-events-none"
        sizes="(max-width: 1024px) 100vw, 80vw"
        draggable={false}
      />

      {/* Before image — clipped */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
      >
        <Image
          src={before}
          alt={altBefore}
          fill
          unoptimized
          className="object-cover"
          sizes="(max-width: 1024px) 100vw, 80vw"
          draggable={false}
        />
      </div>

      {/* Labels */}
      <div className="absolute bottom-5 left-5 z-10 pointer-events-none">
        <span className="bg-luxury/75 backdrop-blur-sm text-ivory text-[10px] font-sans font-medium tracking-[0.2em] uppercase px-3 py-1.5">
          {beforeLabel}
        </span>
      </div>
      <div className="absolute bottom-5 right-5 z-10 pointer-events-none">
        <span className="bg-luxury/75 backdrop-blur-sm text-ivory text-[10px] font-sans font-medium tracking-[0.2em] uppercase px-3 py-1.5">
          {afterLabel}
        </span>
      </div>

      {/* Divider line */}
      <div
        className="absolute top-0 bottom-0 z-20 pointer-events-none"
        style={{ left: `${position}%` }}
      >
        <div className="absolute inset-y-0 left-0 w-[1.5px] bg-white/80" />

        {/* Handle circle */}
        <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-12 h-12 bg-white rounded-full shadow-[0_4px_20px_rgba(0,0,0,0.3)] flex items-center justify-center">
          <svg width="22" height="14" viewBox="0 0 22 14" fill="none" aria-hidden>
            <path d="M7 1L2 7L7 13" stroke="#111" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M15 1L20 7L15 13" stroke="#111" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
      </div>

      {/* Hint (shown before first interaction) */}
      {position === 45 && (
        <div className="absolute inset-0 flex items-center justify-center z-10 pointer-events-none">
          <div className="bg-luxury/60 backdrop-blur-sm text-ivory text-[10px] font-sans tracking-[0.2em] uppercase px-4 py-2 animate-pulse-glow">
            Arrastra para comparar
          </div>
        </div>
      )}
    </div>
  );
}
