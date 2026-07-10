"use client";

import { useEffect, useRef } from "react";
import { testimonials } from "@/data/testimonials";
import { gsap, Draggable } from "@/lib/gsap";
import { useLineReveal } from "@/hooks/useTextReveal";

export default function Testimonials() {
  const headlineRef = useLineReveal<HTMLHeadingElement>(0);
  const trackRef = useRef<HTMLDivElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const track = trackRef.current;
    const wrap = wrapRef.current;
    if (!track || !wrap) return;

    let draggable: Draggable[] = [];

    const setup = () => {
      draggable.forEach((d) => d.kill());
      const bounds = -(track.scrollWidth - wrap.clientWidth);
      draggable = Draggable.create(track, {
        type: "x",
        edgeResistance: 0.8,
        bounds: { minX: Math.min(bounds, 0), maxX: 0 },
        inertia: true,
        cursor: "grab",
        activeCursor: "grabbing",
      });
    };

    setup();
    window.addEventListener("resize", setup);
    return () => {
      window.removeEventListener("resize", setup);
      draggable.forEach((d) => d.kill());
    };
  }, []);

  const nudge = (dir: 1 | -1) => {
    const track = trackRef.current;
    const wrap = wrapRef.current;
    if (!track || !wrap) return;
    const bounds = -(track.scrollWidth - wrap.clientWidth);
    const current = gsap.getProperty(track, "x") as number;
    const target = gsap.utils.clamp(Math.min(bounds, 0), 0, current + dir * 380);
    gsap.to(track, { x: target, duration: 0.6, ease: "power3.out" });
  };

  return (
    <section className="bg-[var(--color-paper-dim)] py-24 md:py-32">
      <div className="mb-12 flex flex-col gap-6 px-6 md:flex-row md:items-end md:justify-between md:px-12">
        <div>
          <p className="mb-4 text-xs uppercase tracking-[0.4em] text-[var(--color-accent)]">
            Testimonials
          </p>
          <h2
            ref={headlineRef}
            className="font-serif text-4xl leading-[1.05] text-[var(--color-ink)] opacity-0 md:text-6xl"
          >
            Words from our clients
          </h2>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => nudge(1)}
            data-cursor-hover
            aria-label="Scroll testimonials left"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-[var(--color-ink)]/20 text-[var(--color-ink)] transition-colors hover:border-[var(--color-accent)] hover:text-[var(--color-accent)]"
          >
            ←
          </button>
          <button
            onClick={() => nudge(-1)}
            data-cursor-hover
            aria-label="Scroll testimonials right"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-[var(--color-ink)]/20 text-[var(--color-ink)] transition-colors hover:border-[var(--color-accent)] hover:text-[var(--color-accent)]"
          >
            →
          </button>
        </div>
      </div>

      <div ref={wrapRef} className="overflow-hidden px-6 md:px-12">
        <div ref={trackRef} className="flex w-max cursor-grab gap-6 active:cursor-grabbing">
          {testimonials.map((t) => (
            <div
              key={t.name}
              className="w-[85vw] shrink-0 rounded-sm border border-[var(--color-line)] bg-[var(--color-paper)] p-8 sm:w-[420px]"
            >
              <div className="mb-4 flex gap-1 text-[var(--color-accent)]">
                {Array.from({ length: t.rating }).map((_, i) => (
                  <svg key={i} viewBox="0 0 20 20" fill="currentColor" className="h-4 w-4">
                    <path d="M10 1.5l2.6 5.6 6.1.6-4.6 4.1 1.3 6-5.4-3.1-5.4 3.1 1.3-6-4.6-4.1 6.1-.6z" />
                  </svg>
                ))}
              </div>
              <p className="font-serif text-xl italic leading-snug text-[var(--color-ink)] md:text-2xl">
                &ldquo;{t.quote}&rdquo;
              </p>
              <div className="mt-6 flex items-center gap-3">
                <img src={t.portrait} alt={t.name} className="h-11 w-11 rounded-full object-cover" />
                <div>
                  <p className="text-sm text-[var(--color-ink)]">{t.name}</p>
                  <p className="text-xs text-[var(--color-ink-faint)]">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
