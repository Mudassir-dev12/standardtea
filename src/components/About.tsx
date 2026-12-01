"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowRight,
  Leaf,
  Crown,
  ShieldCheck,
  Gem,
  Handshake,
  Coffee,
} from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const STATS = [
  { icon: Leaf, value: "1983", label: "Founded" },
  { icon: Crown, value: "40+", label: "Years Legacy" },
  { icon: ShieldCheck, value: "100%", label: "Pure Leaf" },
];

const BOTTOM_HIGHLIGHTS = [
  { icon: Leaf, label: "Rich Taste" },
  { icon: Gem, label: "Premium Quality" },
  { icon: Handshake, label: "Trusted By Millions" },
  { icon: Coffee, label: "A Cup Of Goodness" },
];

export default function About() {
  const sectionRef = useRef<HTMLElement>(null);
  const imgRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from(".about-line", {
        y: 26,
        opacity: 0,
        duration: 0.8,
        stagger: 0.12,
        ease: "power2.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 78%",
          once: true,
        },
      });

      if (imgRef.current) {
        gsap.fromTo(
          imgRef.current,
          { scale: 1.06 },
          {
            scale: 1,
            ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative overflow-hidden bg-[#062917] text-[#FBF7E9]"
    >
      {/* Main Split Area */}
      <div className="relative grid grid-cols-1 lg:grid-cols-12 min-h-[560px]">
        {/* Left Deep Green Content Panel with Curved Gold Divider on Desktop */}
        <div className="relative z-10 flex flex-col justify-center bg-gradient-to-br from-[#062917] via-[#0B3D24] to-[#0F5132] px-6 py-14 sm:px-12 lg:col-span-6 lg:px-16 lg:py-16">
          {/* Top Leaf Ornament */}
          <div className="about-line mb-3 flex items-center gap-3">
            <span className="h-px w-12 bg-[#E6B85C]/60" />
            <Leaf className="h-4 w-4 text-[#E6B85C]" />
            <span className="h-px w-12 bg-[#E6B85C]/60" />
          </div>

          <h2 className="about-line font-serif text-4xl sm:text-5xl lg:text-[54px] font-medium leading-[1.08]">
            About <span className="text-[#E6B85C]">Standard Tea</span>
          </h2>

          <p className="about-line mt-5 max-w-xl text-sm sm:text-[15px] leading-relaxed text-[#FBF7E9]/85">
            For over four decades, Standard Tea Pvt Ltd has been woven into the
            morning rituals and evening gatherings of Pakistani households. From
            the bustling tea stalls of Karachi and Lahore to quiet family tables,
            our master blenders select only crisp, high-altitude harvests.
          </p>
          <p className="about-line mt-3.5 max-w-xl text-sm sm:text-[15px] leading-relaxed text-[#FBF7E9]/80">
            Every packet is sealed at peak freshness to preserve the deep amber
            liquor, brisk malty body, and comforting aroma that truly set the
            standard in tea.
          </p>

          {/* 3 Outlined Stat Cards */}
          <div className="about-line mt-7 grid max-w-lg grid-cols-3 gap-3 sm:gap-4">
            {STATS.map((stat) => {
              const Icon = stat.icon;
              return (
                <div
                  key={stat.label}
                  className="flex flex-col items-center justify-center rounded-xl border border-[#E6B85C]/25 bg-[#052012]/55 px-3 py-3.5 text-center backdrop-blur-xs"
                >
                  <Icon className="mb-1.5 h-4 w-4 text-[#E6B85C]" />
                  <p className="font-serif text-2xl sm:text-3xl font-bold leading-none text-[#E6B85C]">
                    {stat.value}
                  </p>
                  <p className="mt-1.5 text-[10px] font-medium uppercase tracking-[0.16em] text-[#FBF7E9]/75">
                    {stat.label}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Golden Pill CTA */}
          <div className="about-line mt-7">
            <Link
              href="#products"
              className="group inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-[#E2AD44] via-[#F2C96B] to-[#E2AD44] px-7 py-3.5 text-xs font-bold uppercase tracking-[0.2em] text-[#1A1A1A] shadow-lg transition-transform duration-300 hover:scale-[1.02]"
            >
              <span>Discover Our Blends</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </div>

          {/* Curved Golden Divider SVG Edge on Desktop */}
          <svg
            aria-hidden="true"
            viewBox="0 0 80 600"
            preserveAspectRatio="none"
            className="pointer-events-none hidden lg:block absolute top-0 -right-12 h-full w-24 z-20"
          >
            <path
              d="M 0,0 L 55,0 Q 10,300 45,600 L 0,600 Z"
              fill="#0D482B"
            />
            <path
              d="M 55,0 Q 10,300 45,600"
              fill="none"
              stroke="#E6B85C"
              strokeWidth="4"
            />
          </svg>
        </div>

        {/* Right Tea Plantation & Steaming Chai Cup Photo */}
        <div className="relative min-h-[360px] sm:min-h-[440px] lg:col-span-6 lg:min-h-full overflow-hidden">
          <div ref={imgRef} className="absolute inset-0 will-change-transform">
            <Image
              src="/images/about-cup-garden.jpg"
              alt="Steaming porcelain cup of Pakistani chai overlooking misty tea plantations at sunrise"
              fill
              className="object-cover object-center"
            />
          </div>
        </div>
      </div>

      {/* Bottom Feature Strip */}
      <div className="relative z-20 border-t border-[#E6B85C]/25 bg-[#052113] py-4 px-4 sm:px-8">
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-4 sm:grid-cols-4">
          {BOTTOM_HIGHLIGHTS.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={item.label}
                className={`flex items-center justify-center gap-2.5 text-xs font-medium uppercase tracking-[0.18em] text-[#FBF7E9]/90 ${
                  idx < BOTTOM_HIGHLIGHTS.length - 1
                    ? "sm:border-r sm:border-[#E6B85C]/20"
                    : ""
                }`}
              >
                <Icon className="h-4 w-4 text-[#E6B85C]" />
                <span>{item.label}</span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
