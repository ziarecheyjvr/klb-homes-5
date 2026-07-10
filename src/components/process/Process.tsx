"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";
import { useLineReveal } from "@/hooks/useTextReveal";
import MagneticButton from "../MagneticButton";

export default function Process() {
  const headlineRef = useLineReveal<HTMLHeadingElement>(0);
  const imageWrapRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const numberRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        imageWrapRef.current,
        { clipPath: "inset(100% 0% 0% 0%)" },
        {
          clipPath: "inset(0% 0% 0% 0%)",
          duration: 1.3,
          ease: "expo.out",
          scrollTrigger: { trigger: imageWrapRef.current, start: "top 80%" },
        }
      );

      gsap.fromTo(
        cardRef.current,
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: { trigger: cardRef.current, start: "top 85%" },
        }
      );

      gsap.fromTo(
        numberRef.current,
        { opacity: 0.15, scale: 0.9 },
        {
          opacity: 1,
          scale: 1,
          ease: "none",
          scrollTrigger: {
            trigger: numberRef.current,
            start: "top 80%",
            end: "top 30%",
            scrub: 0.5,
          },
        }
      );
    });
    return () => ctx.revert();
  }, []);

  return (
    <section id="process" className="bg-[var(--color-paper)] px-6 py-24 md:px-12 md:py-32">
      <div className="grid grid-cols-1 gap-14 md:grid-cols-12 md:gap-10">
        <div className="md:col-span-6">
          <p className="mb-4 text-xs uppercase tracking-[0.4em] text-[var(--color-accent)]">
            KLB Homes Developments
          </p>
          <h2
            ref={headlineRef}
            className="font-serif text-4xl leading-[1.05] text-[var(--color-ink)] opacity-0 md:text-5xl"
          >
            Property Investment
            <br />& Renovation Service
          </h2>
          <p className="mt-8 max-w-lg text-sm leading-relaxed text-[var(--color-ink-soft)] md:text-base">
            At KLB Homes, we believe real estate investment should be both profitable and
            stress-free. Renovating a property can be one of the most rewarding strategies
            in today&apos;s market — offering the potential for strong returns and long-term
            value. But for many investors, the process can feel overwhelming, filled with
            time-consuming decisions, complex planning, and unexpected construction
            challenges.
          </p>
          <p className="mt-6 max-w-lg font-serif text-xl italic leading-snug text-[var(--color-accent)] md:text-2xl">
            &ldquo;That&apos;s where we come in. Let your capital work for you — while we
            take care of the rest.&rdquo;
          </p>
          <div className="mt-8">
            <MagneticButton variant="pill" as="a" href="#contact">
              Discover
            </MagneticButton>
          </div>
        </div>

        <div className="relative md:col-span-6">
          <div ref={imageWrapRef} className="relative aspect-[4/5] overflow-hidden rounded-sm">
            <img
              src="https://images.unsplash.com/photo-1600585154526-990dced4db0d?q=80&w=1200&auto=format&fit=crop"
              alt="KLB Homes Developments — Las Palmeras"
              className="h-full w-full object-cover"
            />
          </div>

          <div
            ref={cardRef}
            className="glass relative z-10 -mt-16 ml-4 mr-4 rounded-sm p-6 md:-mt-20 md:ml-8 md:mr-0 md:max-w-sm md:p-8"
          >
            <div className="mb-4 flex items-baseline gap-3">
              <span ref={numberRef} className="font-serif text-4xl text-[var(--color-accent)]">
                01
              </span>
              <p className="text-[10px] uppercase tracking-[0.2em] text-[var(--color-ink-faint)]">
                Property Buyers Experience
              </p>
            </div>
            <h3 className="font-serif text-2xl text-[var(--color-ink)]">Discovery Consultation</h3>
            <p className="mt-3 text-sm leading-relaxed text-[var(--color-ink-soft)]">
              Our collaboration begins with a comprehensive consultation — available via
              video call or in person — to thoroughly understand your preferences,
              requirements, and investment goals. We&apos;ll gather all essential details
              into your exclusive client portfolio, defining the scope of our engagement
              before beginning our search.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
