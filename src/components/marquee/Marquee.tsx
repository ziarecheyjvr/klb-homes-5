"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";

const ITEMS = [
  "Golden Mile",
  "Puerto Banús",
  "Nueva Andalucía",
  "Sierra Blanca",
  "Benahavís",
  "Sotogrande",
  "Estepona",
];

export default function Marquee() {
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const width = track.scrollWidth / 2;
    const tween = gsap.to(track, {
      x: -width,
      duration: 26,
      ease: "none",
      repeat: -1,
    });
    return () => {
      tween.kill();
    };
  }, []);

  return (
    <div className="overflow-hidden border-y border-[var(--color-line)] bg-[var(--color-paper-dim)] py-5">
      <div ref={trackRef} className="flex w-max items-center gap-10 whitespace-nowrap">
        {[...ITEMS, ...ITEMS].map((item, i) => (
          <span
            key={i}
            className="flex items-center gap-10 font-serif text-2xl italic text-[var(--color-ink-soft)] md:text-3xl"
          >
            {item}
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-accent)]" />
          </span>
        ))}
      </div>
    </div>
  );
}
