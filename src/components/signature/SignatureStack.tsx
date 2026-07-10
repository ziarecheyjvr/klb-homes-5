"use client";

import { useEffect, useRef } from "react";
import { featured } from "@/data/properties";
import { gsap } from "@/lib/gsap";
import { useLineReveal } from "@/hooks/useTextReveal";

const CARDS = featured.slice(0, 5);

export default function SignatureStack() {
  const headlineRef = useLineReveal<HTMLHeadingElement>(0);
  const sectionRef = useRef<HTMLDivElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const statRefs = useRef<(HTMLSpanElement | null)[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      cardRefs.current.forEach((card, i) => {
        if (!card) return;
        gsap.set(card, { yPercent: i === 0 ? 0 : 100 });
      });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: () => `+=${(CARDS.length - 1) * window.innerHeight}`,
          scrub: 0.7,
          pin: true,
        },
      });

      CARDS.forEach((_, i) => {
        if (i === 0) return;
        tl.to(
          cardRefs.current[i - 1]!,
          { scale: 0.92, filter: "brightness(0.7)", duration: 1 },
          i - 1
        );
        tl.to(cardRefs.current[i]!, { yPercent: 0, duration: 1, ease: "power2.inOut" }, i - 1);

        const stat = statRefs.current[i];
        if (stat) {
          const val = parseInt(stat.dataset.value || "0", 10);
          tl.fromTo(
            stat,
            { innerText: 0 },
            { innerText: val, duration: 0.8, ease: "power2.out", snap: { innerText: 1 } },
            i - 0.6
          );
        }
      });

      const firstStat = statRefs.current[0];
      if (firstStat) {
        gsap.set(firstStat, { innerText: parseInt(firstStat.dataset.value || "0", 10) });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="relative bg-[var(--color-ink)]">
      <div ref={stickyRef} className="relative h-screen w-full overflow-hidden">
        <div className="absolute left-6 top-10 z-20 max-w-lg md:left-12 md:top-14">
          <p className="mb-4 text-xs uppercase tracking-[0.4em] text-[var(--color-accent-soft)]">
            Featured
          </p>
          <h2
            ref={headlineRef}
            className="font-serif text-3xl leading-[1.05] text-[var(--color-paper)] opacity-0 md:text-5xl"
          >
            Signature homes, defined by Marbella
          </h2>
        </div>

        {CARDS.map((p, i) => {
          const areaNum = parseInt(p.area.replace(/[^\d]/g, ""), 10) || 0;
          return (
            <div
              key={p.id}
              ref={(el) => {
                cardRefs.current[i] = el;
              }}
              className="absolute inset-0 will-change-transform"
            >
              <img src={p.image} alt={p.name} className="h-full w-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-ink)] via-[var(--color-ink)]/10 to-[var(--color-ink)]/40" />
              <div className="absolute inset-x-6 bottom-10 z-10 flex flex-col gap-4 text-[var(--color-paper)] md:inset-x-12 md:bottom-14 md:flex-row md:items-end md:justify-between">
                <div>
                  <h3 className="font-serif text-3xl italic md:text-5xl">{p.name}</h3>
                  <p className="mt-2 text-xs uppercase tracking-[0.2em] text-[var(--color-paper)]/70">
                    {p.location}
                  </p>
                </div>
                <div className="flex gap-8">
                  <div>
                    <span
                      ref={(el) => {
                        statRefs.current[i] = el;
                      }}
                      data-value={areaNum}
                      className="font-serif text-3xl"
                    >
                      0
                    </span>
                    <span className="font-serif text-3xl">m²</span>
                    <p className="text-[10px] uppercase tracking-[0.2em] text-[var(--color-paper)]/60">
                      Size
                    </p>
                  </div>
                  <div>
                    <p className="font-serif text-3xl">{p.price}</p>
                    <p className="text-[10px] uppercase tracking-[0.2em] text-[var(--color-paper)]/60">
                      Price
                    </p>
                  </div>
                </div>
              </div>
            </div>
          );
        })}

        <div className="absolute bottom-6 right-6 z-20 flex gap-1.5 md:right-12">
          {CARDS.map((_, i) => (
            <span key={i} className="h-1 w-6 rounded-full bg-[var(--color-paper)]/30" />
          ))}
        </div>
      </div>
    </section>
  );
}
