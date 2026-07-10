"use client";

import { useEffect, useRef } from "react";
import SplitType from "split-type";
import { gsap } from "@/lib/gsap";

function waitForFonts(): Promise<void> {
  if (typeof document === "undefined" || !document.fonts) return Promise.resolve();
  return document.fonts.ready.then(() => undefined);
}

export function useCharReveal<T extends HTMLElement>(delay = 0) {
  const ref = useRef<T | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    let cancelled = false;
    let split: SplitType | null = null;
    let tl: gsap.core.Timeline | null = null;
    let resizeTimeout: ReturnType<typeof setTimeout>;

    const onResize = () => {
      clearTimeout(resizeTimeout);
      resizeTimeout = setTimeout(() => {
        split?.split({ types: "lines,words,chars" });
        if (split) gsap.set(split.chars, { yPercent: 0, opacity: 1 });
      }, 200);
    };

    waitForFonts().then(() => {
      if (cancelled) return;
      split = new SplitType(el, { types: "lines,words,chars", tagName: "span" });
      gsap.set(el, { opacity: 1 });
      tl = gsap.timeline({ delay });
      tl.from(split.chars, {
        yPercent: 120,
        opacity: 0,
        duration: 1.1,
        ease: "expo.out",
        stagger: 0.018,
      });
      window.addEventListener("resize", onResize);
    });

    return () => {
      cancelled = true;
      clearTimeout(resizeTimeout);
      window.removeEventListener("resize", onResize);
      split?.revert();
      tl?.kill();
    };
  }, [delay]);

  return ref;
}

export function useLineReveal<T extends HTMLElement>(delay = 0) {
  const ref = useRef<T | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    let cancelled = false;
    let split: SplitType | null = null;
    let tl: gsap.core.Timeline | null = null;
    let resizeTimeout: ReturnType<typeof setTimeout>;

    const onResize = () => {
      clearTimeout(resizeTimeout);
      resizeTimeout = setTimeout(() => {
        split?.split({ types: "lines" });
        if (split) gsap.set(split.lines, { yPercent: 0, opacity: 1 });
      }, 200);
    };

    waitForFonts().then(() => {
      if (cancelled) return;
      split = new SplitType(el, { types: "lines", tagName: "span" });
      gsap.set(el, { opacity: 1 });
      tl = gsap.timeline({
        delay,
        scrollTrigger: {
          trigger: el,
          start: "top 88%",
        },
      });
      tl.from(split.lines, {
        yPercent: 110,
        opacity: 0,
        duration: 1,
        ease: "expo.out",
        stagger: 0.09,
      });
      window.addEventListener("resize", onResize);
    });

    return () => {
      cancelled = true;
      clearTimeout(resizeTimeout);
      window.removeEventListener("resize", onResize);
      split?.revert();
      tl?.kill();
    };
  }, [delay]);

  return ref;
}
