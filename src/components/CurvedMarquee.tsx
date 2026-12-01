"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

const ARC_TEXT =
  "MADE IN PAKISTAN • SINCE 1983 • MADE IN PAKISTAN • SINCE 1983 • MADE IN PAKISTAN • SINCE 1983 • ";

export default function CurvedMarquee() {
  const textPathRef = useRef<SVGTextPathElement>(null);

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion || !textPathRef.current) return;

    const tween = gsap.fromTo(
      textPathRef.current,
      { attr: { startOffset: "0%" } },
      {
        attr: { startOffset: "-33.33%" },
        duration: 24,
        repeat: -1,
        ease: "none",
      }
    );

    return () => {
      tween.kill();
    };
  }, []);

  return (
    <section
      id="curved-marquee"
      aria-label="Heritage Banner"
      className="relative w-full overflow-hidden bg-[#FBF7E9] pt-6 pb-2"
    >
      <div className="mx-auto w-full max-w-[1600px]">
        <svg
          viewBox="0 0 1440 190"
          className="w-full h-auto overflow-visible"
          aria-hidden="true"
        >
          <defs>
            <path
              id="gentleArcPath"
              d="M -120, 145 Q 720, 20 1560, 145"
              fill="none"
            />
          </defs>
          <text
            fill="#6E5D47"
            fillOpacity="0.85"
            className="font-serif uppercase select-none"
            style={{
              fontSize: "46px",
              letterSpacing: "0.22em",
              fontWeight: 500,
            }}
          >
            <textPath ref={textPathRef} href="#gentleArcPath" startOffset="0%">
              {ARC_TEXT}
            </textPath>
          </text>
        </svg>
      </div>

      {/* Thin vertical line leading into Collections */}
      <div className="mx-auto mt-1 flex justify-center">
        <div className="h-8 w-px bg-[#0F5132]/25" />
      </div>
    </section>
  );
}
