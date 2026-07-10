"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";
import { useCharReveal } from "@/hooks/useTextReveal";
import MagneticButton from "../MagneticButton";

export default function Hero() {
  const headlineRef = useCharReveal<HTMLHeadingElement>(0.4);
  const subRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const eyebrowRef = useRef<HTMLParagraphElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const imageWrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.set([eyebrowRef.current, subRef.current, ctaRef.current], { opacity: 0, y: 16 });
    gsap.set(imageWrapRef.current, { clipPath: "inset(0% 0% 100% 0%)" });

    const tl = gsap.timeline({ delay: 0.15 });
    tl.to(eyebrowRef.current, { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" })
      .to(imageWrapRef.current, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.4, ease: "expo.out" }, 0.1)
      .to(subRef.current, { opacity: 1, y: 0, duration: 0.9, ease: "power3.out" }, 1.5)
      .to(ctaRef.current, { opacity: 1, y: 0, duration: 0.9, ease: "power3.out" }, 1.7);

    gsap.fromTo(imageRef.current, { scale: 1.18 }, { scale: 1, duration: 20, ease: "none" });

    const onMove = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 2;
      const y = (e.clientY / window.innerHeight - 0.5) * 2;
      gsap.to(imageRef.current, { x: -x * 14, y: -y * 10, duration: 1.2, ease: "power3.out" });
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  return (
    <section id="hero" className="relative flex min-h-[100svh] w-full flex-col pt-24 md:flex-row md:pt-0">
      <div className="relative z-10 flex w-full flex-1 flex-col justify-center px-6 py-12 md:w-[46%] md:px-12 md:py-0">
        <p
          ref={eyebrowRef}
          className="mb-6 text-xs uppercase tracking-[0.4em] text-[var(--color-accent)]"
        >
          Marbella&apos;s Premier Boutique Real Estate Agency
        </p>
        <h1
          ref={headlineRef}
          className="font-serif text-[13vw] leading-[0.92] tracking-tight text-[var(--color-ink)] opacity-0 sm:text-[8vw] md:text-[4.6vw]"
        >
          Your Dream Marbella
          <br />
          <span className="italic text-[var(--color-accent)]">Property Awaits</span>
        </h1>
        <p
          ref={subRef}
          className="mt-8 max-w-md text-sm leading-relaxed text-[var(--color-ink-soft)] md:text-base"
        >
          Discover exceptional properties and personalized service with Marbella&apos;s
          premier boutique real estate agency. Led by Lucie Balasova, we specialize in
          finding your perfect Spanish sanctuary.
        </p>
        <div ref={ctaRef} className="mt-10">
          <MagneticButton variant="link" as="a" href="#contact">
            Book Your Personal Property Consultation
          </MagneticButton>
        </div>
      </div>

      <div className="relative h-[52vh] w-full overflow-hidden md:h-auto md:w-[54%]">
        <div ref={imageWrapRef} className="absolute inset-0 md:m-6 md:rounded-sm md:overflow-hidden">
          <div ref={imageRef} className="absolute inset-0 will-change-transform">
            <img
              src="https://klb-homes.com/wp-content/uploads/2026/04/Las-Palmeras-Exteriors-10mb-5-scaled.jpg"
              alt="Las Palmeras, Marbella"
              className="h-full w-full scale-110 object-cover"
            />
          </div>
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[var(--color-ink)]/25 via-transparent to-transparent" />
        </div>
      </div>
    </section>
  );
}
