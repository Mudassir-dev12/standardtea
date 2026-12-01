"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Truck, Award, ShieldCheck, Headphones } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const TRUST_ITEMS = [
  {
    icon: Truck,
    title: "Nationwide Delivery",
    desc: "Fast, tracked shipping across every city in Pakistan.",
  },
  {
    icon: Award,
    title: "Premium Quality",
    desc: "Handpicked high-grown tea leaves tested since 1983.",
  },
  {
    icon: ShieldCheck,
    title: "Secure Payments",
    desc: "Cash on delivery & encrypted digital checkout.",
  },
  {
    icon: Headphones,
    title: "Customer Support",
    desc: "Dedicated tea specialists ready to assist you.",
  },
];

export default function TrustBar() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from(".trust-card", {
        y: 28,
        opacity: 0,
        duration: 0.8,
        stagger: 0.12,
        ease: "power2.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 85%",
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-label="Our Guarantees"
      className="border-y border-[#0F5132]/10 bg-[#FBF7E9] py-8 sm:py-10"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <div className="grid grid-cols-2 gap-4 sm:gap-8 lg:grid-cols-4">
          {TRUST_ITEMS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="trust-card group flex flex-col items-center rounded-2xl bg-white/60 p-4 text-center sm:items-start sm:bg-transparent sm:p-0 sm:text-left"
              >
                <div className="mb-3 flex h-11 w-11 sm:h-13 sm:w-13 items-center justify-center rounded-xl border border-[#0F5132]/15 bg-white text-[#0F5132] shadow-xs transition-transform duration-300 group-hover:-translate-y-1 group-hover:border-[#F2B705]">
                  <Icon className="h-5 w-5 sm:h-6 sm:w-6 stroke-[1.5]" />
                </div>
                <h3 className="font-serif text-base sm:text-xl font-semibold text-[#1A1A1A]">
                  {item.title}
                </h3>
                <p className="mt-1 text-[11px] sm:text-sm leading-relaxed text-[#5A2D1B]/75">
                  {item.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
