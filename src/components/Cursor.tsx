"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";

export default function Cursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(pointer: coarse)").matches) return;

    const pos = { x: window.innerWidth / 2, y: window.innerHeight / 2 };

    gsap.set([dotRef.current, ringRef.current], { xPercent: -50, yPercent: -50 });

    const onMove = (e: MouseEvent) => {
      pos.x = e.clientX;
      pos.y = e.clientY;
      gsap.to(dotRef.current, { x: pos.x, y: pos.y, duration: 0.12, ease: "power2.out" });
      gsap.to(ringRef.current, { x: pos.x, y: pos.y, duration: 0.5, ease: "power3.out" });
    };

    const onOver = (e: MouseEvent) => {
      const target = (e.target as HTMLElement)?.closest("[data-cursor-hover]");
      gsap.to(ringRef.current, {
        scale: target ? 2.4 : 1,
        opacity: target ? 0.6 : 1,
        duration: 0.4,
        ease: "power3.out",
      });
    };

    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseover", onOver);
    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseover", onOver);
    };
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 z-[100] hidden md:block" aria-hidden>
      <div ref={dotRef} className="fixed left-0 top-0 h-1.5 w-1.5 rounded-full bg-[var(--color-accent)]" />
      <div
        ref={ringRef}
        className="fixed left-0 top-0 h-8 w-8 rounded-full border border-[var(--color-accent)]/50"
      />
    </div>
  );
}
