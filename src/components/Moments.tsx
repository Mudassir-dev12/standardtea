"use client";

import Image from "next/image";
import Link from "next/link";

function InstagramIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

const MOMENTS = [
  { id: 1, src: "/images/moments/moment-1.jpg", alt: "Morning chai ritual" },
  { id: 2, src: "/images/moments/moment-2.jpg", alt: "Golden pour of Standard Tea" },
  { id: 3, src: "/images/moments/moment-3.jpg", alt: "Fresh cardamom steep" },
  { id: 4, src: "/images/moments/moment-4.jpg", alt: "Evening tea pause" },
  { id: 5, src: "/images/hero-lifestyle.jpg", alt: "Traditional brass pot chai pour" },
  { id: 6, src: "/images/about-garden.jpg", alt: "Estate harvest leaves at sunrise" },
  { id: 7, src: "/images/collections/chocolate-tea.jpg", alt: "Velvety cocoa chai moment" },
];

export default function Moments() {
  return (
    <section
      id="moments"
      className="bg-[#FBF7E9] py-14 sm:py-18"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <div className="mb-8 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <h2 className="font-serif text-3xl sm:text-5xl font-light text-[#1A1A1A]">
            Chai &amp; Moments
          </h2>
          <Link
            href="https://www.instagram.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-[#0F5132]/25 bg-white px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#0F5132] transition-colors hover:bg-[#0F5132] hover:text-[#FBF7E9]"
          >
            <InstagramIcon className="h-4 w-4" />
            Follow on Instagram
          </Link>
        </div>

        {/* 7 Tall Rounded Images */}
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-7 sm:gap-4">
          {MOMENTS.map((item) => (
            <Link
              key={item.id}
              href="https://www.instagram.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="group relative aspect-[3/4.3] overflow-hidden rounded-2xl bg-[#5A2D1B]/10 shadow-xs"
            >
              <Image
                src={item.src}
                alt={item.alt}
                fill
                className="object-cover transition-transform duration-500 ease-out group-hover:scale-110"
              />
              <div className="absolute inset-0 flex items-center justify-center bg-[#0F5132]/40 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                <InstagramIcon className="h-6 w-6 text-[#FBF7E9]" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
