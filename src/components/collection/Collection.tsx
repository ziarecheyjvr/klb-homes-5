"use client";

import { useEffect, useRef, useState } from "react";
import { properties, type Property } from "@/data/properties";
import { gsap, Flip } from "@/lib/gsap";
import { useLineReveal } from "@/hooks/useTextReveal";

const CATEGORIES = ["All", "Villa", "Apartment", "Penthouse", "Estate", "Residence"] as const;

export default function Collection() {
  const headlineRef = useLineReveal<HTMLHeadingElement>(0);
  const gridRef = useRef<HTMLDivElement>(null);
  const [filter, setFilter] = useState<(typeof CATEGORIES)[number]>("All");
  const first = useRef(true);

  const list = filter === "All" ? properties : properties.filter((p) => p.category === filter);

  useEffect(() => {
    const cards = gridRef.current?.querySelectorAll("[data-card]");
    if (!cards) return;
    if (first.current) {
      gsap.fromTo(
        cards,
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 0.9,
          stagger: 0.08,
          ease: "power3.out",
          scrollTrigger: { trigger: gridRef.current, start: "top 82%" },
        }
      );
      first.current = false;
    }
  }, []);

  const applyFilter = (cat: (typeof CATEGORIES)[number]) => {
    if (cat === filter) return;
    const state = Flip.getState(gridRef.current!.querySelectorAll("[data-card]"));
    setFilter(cat);
    requestAnimationFrame(() => {
      Flip.from(state, {
        duration: 0.7,
        scale: true,
        ease: "power3.inOut",
        stagger: 0.03,
        absolute: true,
        onEnter: (els) =>
          gsap.fromTo(els, { opacity: 0, scale: 0.85 }, { opacity: 1, scale: 1, duration: 0.5, delay: 0.2 }),
        onLeave: (els) => gsap.to(els, { opacity: 0, scale: 0.85, duration: 0.3 }),
      });
    });
  };

  return (
    <section id="collection" className="bg-[var(--color-paper)] px-6 py-24 md:px-12 md:py-32">
      <div className="mb-14 flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
        <div className="max-w-2xl">
          <p className="mb-4 text-xs uppercase tracking-[0.4em] text-[var(--color-accent)]">
            The Collection
          </p>
          <h2
            ref={headlineRef}
            className="font-serif text-4xl leading-[1.05] text-[var(--color-ink)] opacity-0 md:text-6xl"
          >
            Marbella residences of uncommon distinction
          </h2>
        </div>

        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => applyFilter(cat)}
              data-cursor-hover
              className={`rounded-full border px-4 py-2 text-xs uppercase tracking-[0.15em] transition-colors duration-300 ${
                filter === cat
                  ? "border-[var(--color-accent)] bg-[var(--color-accent)] text-[var(--color-paper)]"
                  : "border-[var(--color-ink)]/20 text-[var(--color-ink-soft)] hover:border-[var(--color-accent)]"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div ref={gridRef} className="grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((p, i) => (
          <PropertyCard key={p.id} property={p} tall={i % 5 === 0} />
        ))}
      </div>
    </section>
  );
}

function PropertyCard({ property, tall }: { property: Property; tall: boolean }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLDivElement>(null);

  const handleMove = (e: React.MouseEvent) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    gsap.to(el, {
      rotateX: -py * 6,
      rotateY: px * 6,
      transformPerspective: 900,
      duration: 0.5,
      ease: "power2.out",
    });
    gsap.to(imgRef.current, { scale: 1.08, duration: 0.6, ease: "power2.out" });
  };

  const handleLeave = () => {
    gsap.to(cardRef.current, { rotateX: 0, rotateY: 0, duration: 0.7, ease: "power2.out" });
    gsap.to(imgRef.current, { scale: 1, duration: 0.6, ease: "power2.out" });
  };

  const specs = [property.beds && `${property.beds} bd`, property.baths && `${property.baths} ba`, property.area]
    .filter(Boolean)
    .join(" · ");

  return (
    <div
      data-card
      ref={cardRef}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      data-cursor-hover
      className={`group cursor-pointer ${tall ? "sm:row-span-2" : ""}`}
      style={{ transformStyle: "preserve-3d" }}
    >
      <div className={`relative overflow-hidden rounded-sm ${tall ? "aspect-[3/4]" : "aspect-[4/3]"}`}>
        <div ref={imgRef} className="absolute inset-0 will-change-transform">
          <img src={property.image} alt={property.name} className="h-full w-full object-cover" />
        </div>
        <span className="absolute left-3 top-3 rounded-full bg-[var(--color-paper)]/90 px-3 py-1 text-[10px] uppercase tracking-[0.15em] text-[var(--color-ink)]">
          {property.category}
        </span>
      </div>
      <div className="mt-4 flex items-baseline justify-between gap-2 border-b border-[var(--color-line)] pb-4">
        <div>
          <h3 className="font-serif text-xl text-[var(--color-ink)] transition-colors duration-300 group-hover:text-[var(--color-accent)]">
            {property.name}
          </h3>
          <p className="mt-1 text-xs uppercase tracking-[0.1em] text-[var(--color-ink-faint)]">
            {property.location}
          </p>
        </div>
        <div className="text-right">
          <p className="font-serif text-lg text-[var(--color-ink)]">{property.price}</p>
          <p className="mt-1 text-xs text-[var(--color-ink-faint)]">{specs}</p>
        </div>
      </div>
    </div>
  );
}
