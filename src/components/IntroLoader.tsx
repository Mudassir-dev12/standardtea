"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

export default function IntroLoader() {
  const [visible, setVisible] = useState(true);
  const [fading, setFading] = useState(false);

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion) {
      setVisible(false);
      return;
    }

    const fadeTimer = setTimeout(() => setFading(true), 750);
    const hideTimer = setTimeout(() => setVisible(false), 1250);

    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(hideTimer);
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#FBF7E9] transition-opacity duration-500 ease-out ${
        fading ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
    >
      <div className="flex flex-col items-center gap-4">
        <div className="relative h-24 w-28 shadow-md animate-pulse">
          <Image
            src="/standard-logo.png"
            alt="Standard Tea Pakistan"
            fill
            priority
            className="object-cover"
          />
        </div>
        <p className="font-serif text-xs uppercase tracking-[0.35em] text-[#0F5132]/80">
          Setting the Standard in Tea · 1983
        </p>
      </div>
    </div>
  );
}
