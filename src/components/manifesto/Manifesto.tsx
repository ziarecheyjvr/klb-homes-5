"use client";

import { useEffect, useRef } from "react";
import SplitType from "split-type";
import { gsap } from "@/lib/gsap";

const TEXT =
  "At KLB Homes, we go beyond traditional real estate — we're your dedicated Personal Property Consultants, focused entirely on representing you, the buyer.";

export default function Manifesto() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLParagraphElement>(null);
  const numberRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const split = new SplitType(textRef.current!, { types: "words", tagName: "span" });

      gsap.set(split.words, { opacity: 0.14 });

      gsap.to(split.words, {
        opacity: 1,
        stagger: 0.06,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "+=120%",
          scrub: 0.6,
          pin: true,
        },
      });

      gsap.fromTo(
        numberRef.current,
        { xPercent: 8, opacity: 0.5 },
        {
          xPercent: -8,
          opacity: 1,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "+=120%",
            scrub: 0.6,
          },
        }
      );

      return () => split.revert();
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative flex h-screen items-center justify-center overflow-hidden bg-[var(--color-paper)]"
    >
      <div
        ref={numberRef}
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 select-none text-center font-serif text-[42vw] leading-none text-[var(--color-paper-dim)]"
      >
        06
      </div>
      <div className="relative z-10 mx-auto max-w-4xl px-8 text-center">
        <p className="mb-6 text-xs uppercase tracking-[0.4em] text-[var(--color-accent)]">
          Beyond Real Estate — The KLB Homes Advantage
        </p>
        <p
          ref={textRef}
          className="font-serif text-3xl leading-snug text-[var(--color-ink)] md:text-5xl"
        >
          {TEXT}
        </p>
      </div>
    </section>
  );
}
