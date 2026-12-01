"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  Leaf,
  Sprout,
  Sparkles,
  Flower2,
  Sun,
  Crown,
  CheckCircle2,
  Flame,
} from "lucide-react";
import collectionsData from "@/data/collections.json";
import type { Collection } from "@/types";

gsap.registerPlugin(ScrollTrigger);

const collections = collectionsData as Collection[];
const STEP_DEG = 360 / collections.length;

const ICONS = {
  leaf: Leaf,
  sprout: Sprout,
  sparkles: Sparkles,
  flower: Flower2,
  sun: Sun,
  crown: Crown,
};

const SPRINKLE_PARTICLES = [
  { top: "-6%", left: "34%", delay: "0s", rotate: "16deg", w: 4, h: 16 },
  { top: "-12%", left: "48%", delay: "0.35s", rotate: "-22deg", w: 3, h: 14 },
  { top: "-4%", left: "58%", delay: "0.7s", rotate: "34deg", w: 4, h: 18 },
  { top: "2%", left: "42%", delay: "1.05s", rotate: "-14deg", w: 3, h: 12 },
  { top: "-9%", left: "54%", delay: "1.4s", rotate: "28deg", w: 4, h: 15 },
  { top: "4%", left: "64%", delay: "1.75s", rotate: "-30deg", w: 3, h: 13 },
];

const CRAFT_HIGHLIGHTS = [
  { label: "Selected Leaves", icon: Leaf },
  { label: "Quality Assured", icon: CheckCircle2 },
  { label: "Slow Roasted", icon: Flame },
];

export default function Collections() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const wheelRef = useRef<HTMLDivElement>(null);
  const touchStartX = useRef<number | null>(null);

  const active = collections[activeIndex];

  // Slow auto-advance when idle
  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % collections.length);
    }, 8000);
    return () => clearInterval(timer);
  }, [isPaused]);

  // Desktop: Pinned long-runway ScrollTrigger with 2.2s scrub inertia for ultra-smooth, slow clockwise rotation
  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion || !sectionRef.current) return;

    const mm = gsap.matchMedia();

    mm.add("(min-width: 1024px)", () => {
      const trigger = ScrollTrigger.create({
        trigger: sectionRef.current,
        start: "top top",
        end: "+=2400",
        pin: true,
        scrub: 2.2,
        onUpdate: (self) => {
          const idx = Math.min(
            collections.length - 1,
            Math.floor(self.progress * collections.length)
          );
          setActiveIndex((prev) => (prev !== idx ? idx : prev));
        },
      });

      return () => {
        trigger.kill();
      };
    });

    mm.add("(max-width: 1023px)", () => {
      const trigger = ScrollTrigger.create({
        trigger: sectionRef.current,
        start: "top 10%",
        end: "+=1400",
        pin: true,
        scrub: 2.2,
        onUpdate: (self) => {
          const idx = Math.min(
            collections.length - 1,
            Math.floor(self.progress * collections.length)
          );
          setActiveIndex((prev) => (prev !== idx ? idx : prev));
        },
      });

      return () => {
        trigger.kill();
      };
    });

    return () => {
      mm.revert();
    };
  }, []);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const diff = touchStartX.current - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 40) {
      if (diff > 0) {
        setActiveIndex((prev) => (prev + 1) % collections.length);
      } else {
        setActiveIndex((prev) => (prev - 1 + collections.length) % collections.length);
      }
    }
    touchStartX.current = null;
  };

  const wheelRotation = activeIndex * STEP_DEG + 12;

  return (
    <section
      id="collections"
      ref={sectionRef}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      style={{ backgroundColor: active.bgColor || "#FBF7E9" }}
      className="relative lg:min-h-screen flex flex-col justify-center overflow-hidden pt-6 pb-16 sm:pt-10 sm:pb-20 lg:pt-14 lg:pb-24 transition-colors duration-1000"
    >
      {/* ==================== MOBILE LAYOUT (< lg) matching &TEA mobile reference ==================== */}
      <div className="mx-auto w-full max-w-lg px-5 lg:hidden">
        {/* Top Active Series Header */}
        <div className="mb-5 flex items-center gap-4 text-sm">
          <span className="font-serif text-lg text-[#C5B393] underline underline-offset-4 decoration-[#D4C5A9]">
            {active.name}
          </span>
          <span className="font-serif text-xl text-[#C5B393]">~</span>
          <span className="text-xs tracking-[0.2em] uppercase text-[#1A1A1A]/80">
            Series
          </span>
        </div>

        {/* 2-Column Split on Mobile: Left List + Highlights, Right Larger Tilted Product */}
        <div className="grid grid-cols-12 items-center gap-1">
          {/* Left Side */}
          <div className="col-span-5 z-20">
            <div className="relative border-l border-[#D4C5A9] pl-3.5 space-y-3.5 py-1">
              {collections.map((item, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    className="relative flex w-full items-center text-left transition-colors"
                  >
                    {isActive && (
                      <span
                        aria-hidden="true"
                        className="absolute -left-[20px] font-serif text-xl font-bold leading-none text-[#1A1A1A]"
                      >
                        ~
                      </span>
                    )}
                    <span
                      className={`font-serif text-[22px] leading-tight transition-colors ${
                        isActive
                          ? "font-medium text-[#1A1A1A]"
                          : "font-normal text-[#C5B393]"
                      }`}
                    >
                      {item.name}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* 3 Craft Highlights */}
            <div className="mt-7 space-y-2.5">
              {CRAFT_HIGHLIGHTS.map((h) => {
                const HighlightIcon = h.icon;
                return (
                  <div
                    key={h.label}
                    className="flex items-center gap-2.5 text-xs text-[#5A2D1B]/80"
                  >
                    <span className="tracking-wide">{h.label}</span>
                    <span className="inline-flex h-6 w-6 items-center justify-center rounded-full border border-[#D4C5A9] text-[#B89F74]">
                      <HighlightIcon className="h-3.5 w-3.5 stroke-[1.5]" />
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Side: Same Clockwise circle_slider wheel animation as PC, sized to avoid right-edge clipping */}
          <div className="col-span-7 relative flex items-center justify-center pr-3 sm:pr-0">
            <div className="circle_slider relative h-64 w-full sm:h-80 flex items-center justify-center overflow-visible">
              <div
                className="cir_slide_drink relative w-44 h-44 sm:w-64 sm:h-64 -translate-x-2 sm:translate-x-0 transition-transform duration-[2000ms] ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform"
                style={{
                  transformOrigin: "50% 210%",
                  transform: `rotate(${activeIndex * STEP_DEG + 6}deg)`,
                }}
              >
                {collections.map((item, idx) => {
                  const isActive = idx === activeIndex;
                  const slideAngle = -idx * STEP_DEG;
                  return (
                    <div
                      key={item.id}
                      className={`cir_slide absolute inset-0 flex items-center justify-center transition-opacity duration-1000 ${
                        isActive ? "in opacity-100 z-10" : "opacity-0 pointer-events-none"
                      }`}
                      style={{
                        transformOrigin: "50% 210%",
                        transform: `rotate(${slideAngle}deg)`,
                      }}
                    >
                      <figure className="relative flex h-44 w-44 sm:h-64 sm:w-64 items-center justify-center">
                        <div
                          aria-hidden="true"
                          className={`cir_gifimg pointer-events-none absolute -top-5 inset-x-0 h-20 transition-all duration-700 ${
                            isActive ? "opacity-80 translate-y-0" : "opacity-0"
                          }`}
                        >
                          {SPRINKLE_PARTICLES.slice(0, 5).map((p, pIdx) => (
                            <span
                              key={pIdx}
                              style={{
                                top: p.top,
                                left: p.left,
                                width: `${p.w}px`,
                                height: `${p.h - 3}px`,
                                backgroundColor:
                                  item.accent === "#5A2D1B" ? "#F2B705" : item.accent,
                                animationDelay: p.delay,
                                transform: `rotate(${p.rotate})`,
                              }}
                              className="absolute rounded-full animate-float-soft opacity-85"
                            />
                          ))}
                        </div>

                        <div className="relative h-full w-full">
                          <Image
                            src={item.image}
                            alt={item.name}
                            fill
                            className="cir_mainimg object-contain drop-shadow-[0_20px_28px_rgba(26,26,26,0.22)]"
                          />
                        </div>

                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-y-10 left-1/2 -translate-x-1/2 flex items-end"
                        >
                          <div className="h-20 w-px bg-white/85" />
                        </div>
                      </figure>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Action Row on Mobile */}
        <div className="mt-6 flex items-center justify-end pt-2">
          <Link
            href="#products"
            className="text-xs tracking-[0.16em] uppercase text-[#1A1A1A]/45 hover:text-[#1A1A1A]"
          >
            Skip Intro
          </Link>
        </div>
      </div>

      {/* ==================== DESKTOP LAYOUT (lg+) ==================== */}
      <div className="hidden lg:block mx-auto w-full max-w-7xl px-8">
        <div className="mb-8">
          <h2 className="font-serif text-5xl font-light text-[#1A1A1A]">
            Explore Our Blends
          </h2>
        </div>

        <div className="grid grid-cols-12 items-center gap-10">
          {/* Left Vertical Category List */}
          <div className="col-span-5 space-y-2.5 z-20">
            {collections.map((item, idx) => {
              const isActive = idx === activeIndex;
              const Icon = ICONS[item.icon];
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  onMouseEnter={() => setActiveIndex(idx)}
                  className={`group relative flex w-full items-start gap-4 rounded-2xl px-4 py-3 text-left transition-all duration-500 ${
                    isActive
                      ? "bg-white/80 shadow-xs"
                      : "opacity-60 hover:opacity-90"
                  }`}
                >
                  <div className="flex flex-col items-center pt-1">
                    <span
                      className={`font-serif text-lg leading-none transition-colors ${
                        isActive ? "text-[#0F5132]" : "text-[#B8A88A]"
                      }`}
                    >
                      {isActive ? "~" : "•"}
                    </span>
                    <div
                      className={`mt-1 w-px transition-all duration-500 ${
                        isActive ? "h-8 bg-[#0F5132]" : "h-3 bg-[#D4C5A9]"
                      }`}
                    />
                  </div>

                  <div className="flex-1">
                    <div className="flex items-center gap-2.5">
                      <Icon
                        className={`h-4 w-4 transition-colors ${
                          isActive ? "text-[#0F5132]" : "text-[#B8A88A]"
                        }`}
                      />
                      <span
                        className={`font-serif text-3xl tracking-tight transition-colors ${
                          isActive
                            ? "font-semibold text-[#1A1A1A]"
                            : "font-normal text-[#A8987A]"
                        }`}
                      >
                        {item.name}
                      </span>
                    </div>
                    {isActive && (
                      <p className="mt-1 text-sm leading-relaxed text-[#5A2D1B]/80">
                        {item.description}
                      </p>
                    )}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right: &TEA-style Clockwise circle_slider */}
          <div
            className="relative flex flex-col items-center justify-center col-span-7"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
          >
            <div className="circle_slider relative h-[460px] w-full flex items-center justify-center overflow-visible">
              <div
                ref={wheelRef}
                className="cir_slide_drink relative w-[370px] h-[370px] transition-transform duration-[2000ms] ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform"
                style={{
                  transformOrigin: "50% 210%",
                  transform: `rotate(${wheelRotation}deg)`,
                }}
              >
                {collections.map((item, idx) => {
                  const isActive = idx === activeIndex;
                  const slideAngle = -idx * STEP_DEG;
                  return (
                    <div
                      key={item.id}
                      className={`cir_slide absolute inset-0 flex items-center justify-center transition-opacity duration-1000 ${
                        isActive ? "in opacity-100 z-10" : "opacity-0 pointer-events-none"
                      }`}
                      style={{
                        transformOrigin: "50% 210%",
                        transform: `rotate(${slideAngle}deg)`,
                      }}
                    >
                      <figure
                        data-bgcolor={item.bgColor}
                        className={`relative flex h-[350px] w-[350px] items-center justify-center transition-transform duration-1000 ease-out ${
                          isHovered && isActive ? "scale-105 rotate-2" : "scale-100 rotate-0"
                        }`}
                      >
                        <div
                          aria-hidden="true"
                          className={`cir_gifimg pointer-events-none absolute -top-6 inset-x-0 h-28 transition-all duration-700 ${
                            isActive
                              ? isHovered
                                ? "opacity-100 -translate-y-2 scale-110"
                                : "opacity-80 translate-y-0 scale-100"
                              : "opacity-0"
                          }`}
                        >
                          {SPRINKLE_PARTICLES.map((p, pIdx) => (
                            <span
                              key={pIdx}
                              style={{
                                top: p.top,
                                left: p.left,
                                width: `${p.w}px`,
                                height: `${p.h}px`,
                                backgroundColor: item.accent === "#5A2D1B" ? "#F2B705" : item.accent,
                                animationDelay: p.delay,
                                transform: `rotate(${p.rotate})`,
                              }}
                              className="absolute rounded-full animate-float-soft opacity-85"
                            />
                          ))}
                        </div>

                        <div className="relative h-full w-full">
                          <Image
                            src={item.image}
                            alt={item.name}
                            fill
                            className="cir_mainimg object-contain drop-shadow-[0_28px_38px_rgba(26,26,26,0.22)]"
                          />
                        </div>

                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-y-12 left-1/2 -translate-x-1/2 flex flex-col items-center justify-end"
                        >
                          <div className="h-28 w-px bg-white/85 shadow-[0_0_6px_rgba(255,255,255,0.8)]" />
                        </div>
                      </figure>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Huge Faded Scrolling Background Word */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 right-0 overflow-hidden select-none"
      >
        <div className="animate-marquee-slow whitespace-nowrap font-serif text-[72px] sm:text-[116px] lg:text-[148px] font-bold leading-none tracking-tight text-[#5A2D1B]/25">
          <span className="mx-8">{active.bgWord}</span>
          <span className="mx-8">{active.bgWord}</span>
          <span className="mx-8">{active.bgWord}</span>
          <span className="mx-8">{active.bgWord}</span>
        </div>
      </div>
    </section>
  );
}
