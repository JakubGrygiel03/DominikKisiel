"use client";

import Image from "next/image";
import { useState } from "react";

type Aspect = "portrait" | "square" | "hero";

type EditorialArtworkProps = {
  src?: string | null;
  title: string;
  subtitle?: string;
  year?: string;
  label?: string;
  alt?: string;
  aspect?: Aspect;
  className?: string;
  priority?: boolean;
};

const aspectClass: Record<Aspect, string> = {
  portrait: "aspect-[3/4]",
  square: "aspect-square",
  // Balanced for 1366×768 / mobile 375: keep hands visible, avoid dominating the fold.
  hero: "aspect-[4/5] w-full max-w-[min(100%,340px)] sm:aspect-[4/4] sm:max-w-[min(100%,420px)] lg:max-w-[460px]",
};

export function EditorialArtwork({
  src,
  title,
  subtitle,
  year,
  label,
  alt,
  aspect = "square",
  className = "",
  priority = false,
}: EditorialArtworkProps) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const showImage = Boolean(src) && failedSrc !== src;
  const isDataUrl = Boolean(src?.startsWith("data:"));
  const markFailed = () => {
    if (src) setFailedSrc(src);
  };

  return (
    <div
      className={`relative overflow-hidden border border-[var(--obramowanie)] bg-[var(--powierzchnia-ciepla)] ${aspectClass[aspect]} ${className}`}
    >
      {showImage ? (
        isDataUrl ? (
          // next/image does not optimize data: URLs — use plain img
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={src!}
            alt={alt || title}
            className={`absolute inset-0 h-full w-full object-cover ${aspect === "hero" ? "object-[50%_28%]" : "object-center"}`}
            onError={markFailed}
          />
        ) : (
          <Image
            src={src!}
            alt={alt || title}
            fill
            className={`object-cover ${aspect === "hero" ? "object-[50%_28%]" : "object-center"}`}
            sizes="(max-width: 768px) 100vw, 40vw"
            priority={priority}
            unoptimized={false}
            onError={markFailed}
          />
        )
      ) : (
        <div className="absolute inset-0 flex flex-col justify-between p-5 sm:p-6">
          <div className="pointer-events-none absolute inset-0 opacity-40" aria-hidden>
            <svg className="h-full w-full" viewBox="0 0 200 200" preserveAspectRatio="none">
              <line x1="24" y1="20" x2="24" y2="180" stroke="#604528" strokeWidth="0.6" />
              <line x1="48" y1="20" x2="48" y2="180" stroke="#D8CFC2" strokeWidth="0.5" />
              <line x1="72" y1="20" x2="72" y2="180" stroke="#604528" strokeWidth="0.6" />
              <line x1="96" y1="20" x2="96" y2="180" stroke="#D8CFC2" strokeWidth="0.5" />
              <line x1="120" y1="20" x2="120" y2="180" stroke="#C8A878" strokeWidth="0.6" />
              <line x1="144" y1="20" x2="144" y2="180" stroke="#D8CFC2" strokeWidth="0.5" />
              <line x1="168" y1="20" x2="168" y2="180" stroke="#604528" strokeWidth="0.6" />
              <circle cx="100" cy="100" r="36" fill="none" stroke="#C8A878" strokeWidth="0.5" opacity="0.5" />
            </svg>
          </div>
          <div className="relative z-10">
            <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--czerwony)]">
              {label || year || "Dominik Kisiel"}
            </p>
          </div>
          <div className="relative z-10 space-y-1">
            <h3 className="font-serif text-xl leading-tight text-[var(--czarny)] sm:text-2xl">
              {title}
            </h3>
            {subtitle ? (
              <p className="text-sm text-[var(--tekst-pomocniczy)]">{subtitle}</p>
            ) : null}
            {year ? (
              <p className="font-mono text-[11px] text-[var(--tekst-pomocniczy)]">{year}</p>
            ) : null}
          </div>
        </div>
      )}
    </div>
  );
}
