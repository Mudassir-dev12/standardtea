"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useStore } from "@/context/StoreContext";

gsap.registerPlugin(ScrollTrigger);

const RING_TEXT =
  "SHARING • LOVING • SETTING THE STANDARD IN TEA • SHARING • LOVING • SETTING THE STANDARD IN TEA • ";

export default function Hero() {
  const { openMenu } = useStore();
  const heroRef = useRef<HTMLElement>(null);
  const ringRef = useRef<SVGSVGElement>(null);
  const scrollIndicatorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion) return;

    const ctx = gsap.context(() => {
      if (ringRef.current) {
        gsap.fromTo(
          ringRef.current,
          { opacity: 0, scale: 0.94 },
          { opacity: 1, scale: 1, duration: 1.4, delay: 0.2, ease: "power2.out" }
        );

        const spinTween = gsap.to(ringRef.current, {
          rotation: 360,
          duration: 60,
          repeat: -1,
          ease: "none",
          transformOrigin: "50% 50%",
        });

        if (heroRef.current) {
          ScrollTrigger.create({
            trigger: heroRef.current,
            start: "top top",
            end: "bottom top",
            scrub: 0.6,
            onUpdate: (self) => {
              spinTween.timeScale(1 + Math.abs(self.getVelocity()) / 500);
            },
          });
        }
      }

      if (scrollIndicatorRef.current) {
        gsap.fromTo(
          scrollIndicatorRef.current,
          { opacity: 0, y: 12 },
          { opacity: 1, y: 0, duration: 1, delay: 0.8, ease: "power2.out" }
        );
      }
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="hero"
      ref={heroRef}
      className="relative min-h-screen w-full overflow-hidden bg-[#1A1A1A]"
    >
      {/* Full-Screen Background Video (Mobile: heromb.mp4, Desktop: hero.mp4) */}
      <video
        src="/vidoes/heromb.mp4"
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        className="absolute inset-0 h-full w-full object-cover md:hidden"
      />
      <video
        src="/vidoes/hero.mp4"
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        className="hidden md:block absolute inset-0 h-full w-full object-cover"
      />

      {/* Atmospheric Dark Gradient Overlay */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/25 to-black/35"
      />

      {/* Top-Left Brand Logo & Top-Right Curved Hamburger */}
      <div className="pointer-events-none absolute top-0 left-0 right-0 z-30 flex items-center justify-between px-5 py-5 sm:px-10 sm:py-7">
        <Link
          href="#hero"
          aria-label="Standard Tea Home"
          className="pointer-events-auto relative h-12 w-14 sm:h-14 sm:w-16 shadow-md"
        >
          <Image
            src="/standard-logo.png"
            alt="Standard Tea Pakistan Logo"
            fill
            priority
            className="object-cover"
          />
        </Link>
        <button
          type="button"
          onClick={openMenu}
          aria-label="Open navigation menu"
          className="pointer-events-auto group inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#FBF7E9]/35 bg-black/25 backdrop-blur-sm transition-colors hover:border-[#F2B705] hover:bg-[#0F5132]"
        >
          <svg
            viewBox="0 0 28 20"
            className="h-5 w-6 stroke-[#FBF7E9] transition-colors"
            fill="none"
            strokeWidth="1.8"
            strokeLinecap="round"
          >
            <path d="M3 6 Q 14 2, 25 6" />
            <path d="M3 14 Q 14 18, 25 14" />
          </svg>
        </button>
      </div>

      {/* Big Circular Rotating Text Overlay */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 overflow-hidden"
      >
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[140vw] h-[140vw] sm:w-[118vw] sm:h-[118vw] lg:w-[105vw] lg:h-[105vw] max-w-[1400px] max-h-[1400px]">
          <svg
            ref={ringRef}
            viewBox="0 0 1000 1000"
            className="h-full w-full will-change-transform"
          >
            <defs>
              <path
                id="heroCirclePath"
                d="M 500, 500 m -420, 0 a 420,420 0 1,1 840,0 a 420,420 0 1,1 -840,0"
              />
            </defs>
            <text
              fill="#FBF7E9"
              fillOpacity="0.82"
              className="font-serif uppercase"
              style={{ fontSize: "23px", letterSpacing: "0.34em", fontWeight: 300 }}
            >
              <textPath href="#heroCirclePath" startOffset="0%">
                {RING_TEXT}
              </textPath>
            </text>
          </svg>
        </div>
      </div>

      {/* Bottom Center "Scroll Down" with Thin Vertical Line */}
      <div
        ref={scrollIndicatorRef}
        className="pointer-events-auto absolute bottom-4 left-1/2 z-30 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <Link
          href="#curved-marquee"
          className="text-[10px] font-semibold uppercase tracking-[0.28em] text-[#FBF7E9]/90 transition-colors hover:text-[#F2B705]"
        >
          Scroll Down
        </Link>
        <div className="h-7 w-px bg-[#FBF7E9]/60" />
      </div>
    </section>
  );
}
