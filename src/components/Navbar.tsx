"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "@/lib/gsap";
import MagneticButton from "./MagneticButton";

const LINKS = [
  { label: "Home", href: "#hero", image: "https://images.unsplash.com/photo-1613977257363-707ba9348227?q=80&w=1200&auto=format&fit=crop" },
  {
    label: "Buy",
    href: "#collection",
    image: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?q=80&w=1200&auto=format&fit=crop",
    sub: ["Villas", "Apartments", "Residences", "New Developments"],
  },
  { label: "Sell", href: "#contact", image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?q=80&w=1200&auto=format&fit=crop" },
  { label: "Rent", href: "#contact", image: "https://images.unsplash.com/photo-1600585152915-d208bec867a1?q=80&w=1200&auto=format&fit=crop" },
  { label: "Invest", href: "#process", image: "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?q=80&w=1200&auto=format&fit=crop" },
  { label: "About", href: "#about", image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=1200&auto=format&fit=crop" },
  { label: "Contact", href: "#contact", image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=1200&auto=format&fit=crop" },
];

export default function Navbar() {
  const barRef = useRef<HTMLElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const [hoverImg, setHoverImg] = useState(LINKS[0].image);
  const lastY = useRef(0);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      if (open) return;
      if (y > lastY.current && y > 120) {
        gsap.to(barRef.current, { yPercent: -100, duration: 0.5, ease: "power3.out" });
      } else {
        gsap.to(barRef.current, { yPercent: 0, duration: 0.5, ease: "power3.out" });
      }
      lastY.current = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [open]);

  useEffect(() => {
    const overlay = overlayRef.current;
    const items = listRef.current?.querySelectorAll("[data-menu-item]");
    if (!overlay) return;

    if (open) {
      document.body.style.overflow = "hidden";
      gsap.set(overlay, { display: "flex" });
      gsap.fromTo(
        overlay,
        { clipPath: "inset(0% 0% 100% 0%)" },
        { clipPath: "inset(0% 0% 0% 0%)", duration: 0.8, ease: "expo.out" }
      );
      gsap.fromTo(
        items!,
        { yPercent: 110, opacity: 0 },
        { yPercent: 0, opacity: 1, duration: 0.9, ease: "expo.out", stagger: 0.06, delay: 0.2 }
      );
    } else {
      document.body.style.overflow = "";
      gsap.to(overlay, {
        clipPath: "inset(0% 0% 100% 0%)",
        duration: 0.6,
        ease: "power3.in",
        onComplete: () => gsap.set(overlay, { display: "none" }),
      });
    }
  }, [open]);

  const handleLink = (href: string) => {
    setOpen(false);
    setTimeout(() => {
      document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
    }, 500);
  };

  return (
    <>
      <nav
        ref={barRef}
        className="glass fixed inset-x-0 top-0 z-50 flex items-center justify-between px-6 py-4 md:px-10"
      >
        <a href="#hero" className="font-serif text-xl italic tracking-tight text-[var(--color-ink)]">
          KLB Homes
        </a>

        <div className="hidden items-center gap-8 md:flex">
          <span className="text-xs uppercase tracking-[0.2em] text-[var(--color-ink-soft)]">
            +34 600 145 534
          </span>
          <MagneticButton variant="pill" as="a" href="#contact">
            Book a Viewing
          </MagneticButton>
        </div>

        <button
          onClick={() => setOpen(true)}
          data-cursor-hover
          className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[var(--color-ink)]"
        >
          Menu
          <span className="flex h-8 w-8 flex-col items-center justify-center gap-1.5 rounded-full border border-[var(--color-ink)]/25">
            <span className="h-px w-3.5 bg-[var(--color-ink)]" />
            <span className="h-px w-3.5 bg-[var(--color-ink)]" />
          </span>
        </button>
      </nav>

      <div
        ref={overlayRef}
        className="fixed inset-0 z-[60] hidden flex-col bg-[var(--color-paper)] px-6 py-6 md:px-10 md:py-8"
        style={{ clipPath: "inset(0% 0% 100% 0%)" }}
      >
        <div className="flex items-center justify-between">
          <span className="font-serif text-xl italic text-[var(--color-ink)]">KLB Homes</span>
          <button
            onClick={() => setOpen(false)}
            data-cursor-hover
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--color-ink)]/25 text-lg"
            aria-label="Close menu"
          >
            ×
          </button>
        </div>

        <div className="mt-8 grid flex-1 grid-cols-1 gap-10 overflow-y-auto md:grid-cols-12 md:overflow-visible">
          <div ref={listRef} className="md:col-span-7">
            {LINKS.map((link, i) => (
              <div key={link.label} className="border-b border-[var(--color-line)] py-3 md:py-4">
                <div
                  data-menu-item
                  className="flex items-baseline gap-4 md:gap-6"
                  onMouseEnter={() => setHoverImg(link.image)}
                >
                  <span className="font-sans text-xs text-[var(--color-ink-faint)]">
                    0{i + 1}
                  </span>
                  <button
                    onClick={() => handleLink(link.href)}
                    data-cursor-hover
                    className="group font-serif text-[11vw] italic leading-none text-[var(--color-ink)] transition-colors duration-300 hover:text-[var(--color-accent)] sm:text-6xl md:text-7xl"
                  >
                    {link.label}
                  </button>
                </div>
                {link.sub && (
                  <div className="mt-2 flex flex-wrap gap-x-5 gap-y-1 pl-8 md:pl-11">
                    {link.sub.map((s) => (
                      <span key={s} className="text-xs uppercase tracking-[0.15em] text-[var(--color-ink-faint)]">
                        {s}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            ))}

            <div className="mt-8 flex flex-col gap-1 text-sm text-[var(--color-ink-soft)]">
              <a href="mailto:info@klb-homes.com" data-cursor-hover className="hover:text-[var(--color-accent)]">
                info@klb-homes.com
              </a>
              <a href="tel:+34600145534" data-cursor-hover className="hover:text-[var(--color-accent)]">
                +34 600 145 534
              </a>
            </div>
          </div>

          <div ref={imageRef} className="hidden overflow-hidden rounded-sm md:col-span-5 md:block">
            <img
              src={hoverImg}
              alt=""
              className="h-full w-full object-cover transition-opacity duration-500"
            />
          </div>
        </div>
      </div>
    </>
  );
}
