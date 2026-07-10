"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";
import { useLineReveal } from "@/hooks/useTextReveal";

const PILLARS = [
  { title: "Trust", text: "Honest guidance built on genuine care for your interests." },
  { title: "Transparency", text: "Clear communication at every stage of the property journey." },
  { title: "Local Insight", text: "Trusted connections and deep knowledge of Marbella's communities." },
  { title: "Personal Guidance", text: "Understanding your lifestyle, priorities, and long-term goals." },
];

export default function About() {
  const headlineRef = useLineReveal<HTMLHeadingElement>(0);
  const imageWrapRef = useRef<HTMLDivElement>(null);
  const statRef = useRef<HTMLSpanElement>(null);
  const pillarsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        imageWrapRef.current,
        { clipPath: "inset(0% 100% 0% 0%)" },
        {
          clipPath: "inset(0% 0% 0% 0%)",
          duration: 1.2,
          ease: "expo.out",
          scrollTrigger: { trigger: imageWrapRef.current, start: "top 80%" },
        }
      );

      gsap.fromTo(
        statRef.current,
        { innerText: 0 },
        {
          innerText: 6,
          duration: 1.4,
          ease: "power2.out",
          snap: { innerText: 1 },
          scrollTrigger: { trigger: statRef.current, start: "top 85%" },
        }
      );

      const items = pillarsRef.current?.querySelectorAll("[data-pillar]");
      if (items) {
        gsap.fromTo(
          items,
          { opacity: 0, x: -24 },
          {
            opacity: 1,
            x: 0,
            duration: 0.8,
            stagger: 0.15,
            ease: "power3.out",
            scrollTrigger: { trigger: pillarsRef.current, start: "top 80%" },
          }
        );
      }
    });

    return () => ctx.revert();
  }, []);

  return (
    <section id="about" className="bg-[var(--color-paper-dim)] px-6 py-24 md:px-12 md:py-32">
      <div className="grid grid-cols-1 gap-14 md:grid-cols-12 md:gap-10">
        <div className="md:col-span-5">
          <div ref={imageWrapRef} className="relative aspect-[4/5] overflow-hidden rounded-sm">
            <img
              src="https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=1200&auto=format&fit=crop"
              alt="Lucie Balasova, Founder of KLB Homes"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="mt-6 flex items-end justify-between">
            <div>
              <p className="font-serif text-lg italic text-[var(--color-ink)]">Lucie Balasova</p>
              <p className="text-xs uppercase tracking-[0.15em] text-[var(--color-ink-faint)]">
                Property Advisor · Founder of KLB Homes
              </p>
            </div>
            <div className="text-right">
              <span ref={statRef} className="font-serif text-4xl text-[var(--color-accent)]">
                0
              </span>
              <span className="font-serif text-4xl text-[var(--color-accent)]">+</span>
              <p className="text-[10px] uppercase tracking-[0.15em] text-[var(--color-ink-faint)]">
                Years of Experience
              </p>
            </div>
          </div>
          <div className="mt-6 flex flex-wrap gap-2">
            {["Boutique Agency", "100% Buyer-Focused", "Costa del Sol Expertise"].map((b) => (
              <span
                key={b}
                className="rounded-full border border-[var(--color-ink)]/15 px-3 py-1.5 text-[10px] uppercase tracking-[0.12em] text-[var(--color-ink-soft)]"
              >
                {b}
              </span>
            ))}
          </div>
        </div>

        <div className="md:col-span-7">
          <p className="mb-4 text-xs uppercase tracking-[0.4em] text-[var(--color-accent)]">About Us</p>
          <h2
            ref={headlineRef}
            className="font-serif text-4xl leading-[1.05] text-[var(--color-ink)] opacity-0 md:text-6xl"
          >
            Marbella&apos;s Trusted Property Expert
          </h2>
          <p className="mt-8 font-serif text-2xl italic leading-snug text-[var(--color-accent)] md:text-3xl">
            &ldquo;Marbella is more than a destination — it is a way of life.&rdquo;
          </p>
          <p className="mt-6 max-w-xl text-sm leading-relaxed text-[var(--color-ink-soft)] md:text-base">
            With over six years of experience in Marbella&apos;s property market, Lucie
            Balasova helps international buyers find not only the right property, but the
            right place to call home on the Costa del Sol.
          </p>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-[var(--color-ink-soft)] md:text-base">
            Through KLB Homes, she offers a boutique, highly personalised service built on
            trust, transparency, and genuine care — providing expert guidance throughout
            every stage of the property journey.
          </p>

          <div ref={pillarsRef} className="mt-12 grid grid-cols-1 gap-x-8 gap-y-6 sm:grid-cols-2">
            {PILLARS.map((p) => (
              <div key={p.title} data-pillar className="border-t border-[var(--color-ink)]/15 pt-4">
                <h3 className="font-serif text-lg text-[var(--color-ink)]">{p.title}</h3>
                <p className="mt-1 text-sm text-[var(--color-ink-soft)]">{p.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
