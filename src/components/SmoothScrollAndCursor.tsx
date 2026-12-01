"use client";

import { useEffect, useRef, useState } from "react";
import LocomotiveScroll from "locomotive-scroll";
import "locomotive-scroll/dist/locomotive-scroll.css";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function SmoothScrollAndCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const [showCursor, setShowCursor] = useState(false);

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion) return;

    const locomotiveScroll = new LocomotiveScroll({
      lenisOptions: {
        lerp: 0.055,
        smoothWheel: true,
        wheelMultiplier: 0.72,
      },
      scrollCallback: () => {
        ScrollTrigger.update();
      },
    });

    return () => {
      locomotiveScroll.destroy();
    };
  }, []);

  useEffect(() => {
    const isFinePointer = window.matchMedia("(pointer: fine)").matches;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!isFinePointer || reducedMotion) return;

    setShowCursor(true);
    const cursor = cursorRef.current;
    if (!cursor) return;

    const xTo = gsap.quickTo(cursor, "x", { duration: 0.28, ease: "power3.out" });
    const yTo = gsap.quickTo(cursor, "y", { duration: 0.28, ease: "power3.out" });

    const onMove = (e: MouseEvent) => {
      xTo(e.clientX);
      yTo(e.clientY);
    };

    const onEnterInteractive = (e: Event) => {
      const target = e.target as HTMLElement | null;
      if (target?.closest("a, button, [role='button'], input, select")) {
        gsap.to(cursor, { scale: 1.8, opacity: 0.5, duration: 0.25 });
      }
    };

    const onLeaveInteractive = (e: Event) => {
      const target = e.target as HTMLElement | null;
      if (target?.closest("a, button, [role='button'], input, select")) {
        gsap.to(cursor, { scale: 1, opacity: 0.9, duration: 0.25 });
      }
    };

    window.addEventListener("mousemove", onMove);
    document.addEventListener("mouseover", onEnterInteractive);
    document.removeEventListener("mouseout", onLeaveInteractive);
    document.addEventListener("mouseout", onLeaveInteractive);

    return () => {
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseover", onEnterInteractive);
      document.removeEventListener("mouseout", onLeaveInteractive);
    };
  }, []);

  if (!showCursor) return null;

  return (
    <div
      ref={cursorRef}
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[90] -translate-x-1/2 -translate-y-1/2 h-4 w-4 rounded-full border border-[#0F5132]/70 bg-[#F2B705]/20 backdrop-blur-[1px] transition-opacity duration-300"
    />
  );
}
