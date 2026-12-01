"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Search, ShoppingBag, X, ArrowUpRight } from "lucide-react";
import { useStore } from "@/context/StoreContext";

const NAV_LINKS = [
  { label: "Home", href: "#hero" },
  { label: "Products", href: "#products" },
  { label: "Bundle Offers", href: "#collections" },
  { label: "Contact", href: "#footer" },
];

export default function Header() {
  const {
    cartCount,
    openCart,
    isMenuOpen,
    openMenu,
    closeMenu,
    openSearch,
  } = useStore();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 80);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMenuOpen]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 bg-[#FBF7E9]/95 backdrop-blur-md border-b border-[#0F5132]/10 shadow-sm transition-all duration-400 ease-out ${
          visible
            ? "translate-y-0 opacity-100 pointer-events-auto"
            : "-translate-y-full opacity-0 pointer-events-none"
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-8">
          {/* Left Desktop Navigation */}
          <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-7">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="text-xs uppercase tracking-[0.18em] font-medium text-[#1A1A1A] transition-colors hover:text-[#0F5132]"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Mobile Left Search */}
          <div className="flex items-center gap-3 lg:hidden">
            <button
              type="button"
              onClick={openSearch}
              aria-label="Search teas"
              className="p-2 rounded-full text-[#1A1A1A] transition-colors hover:bg-[#0F5132]/10"
            >
              <Search className="h-5 w-5" />
            </button>
          </div>

          {/* Center Brand Logo */}
          <Link
            href="#hero"
            aria-label="Standard Tea Home"
            className="relative flex items-center justify-center lg:absolute lg:left-1/2 lg:-translate-x-1/2"
          >
            <div className="relative h-11 w-14 sm:h-12 sm:w-14 shadow-xs">
              <Image
                src="/standard-logo.png"
                alt="Standard Tea Pakistan Logo"
                fill
                priority
                className="object-cover"
              />
            </div>
          </Link>

          {/* Right Actions: Search, Cart, Curved Hamburger */}
          <div className="flex items-center gap-3 sm:gap-4">
            <button
              type="button"
              onClick={openSearch}
              aria-label="Search teas"
              className="hidden lg:inline-flex p-2 rounded-full text-[#1A1A1A] transition-colors hover:bg-[#0F5132]/10"
            >
              <Search className="h-5 w-5" />
            </button>

            <button
              type="button"
              onClick={openCart}
              aria-label={`Open shopping cart with ${cartCount} items`}
              className="relative inline-flex items-center gap-1.5 rounded-full bg-[#0F5132] px-3 py-1.5 text-xs font-medium tracking-wider uppercase text-[#FBF7E9] transition-colors hover:bg-[#5A2D1B]"
            >
              <ShoppingBag className="h-4 w-4" />
              <span className="hidden sm:inline">Cart</span>
              <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-[#F2B705] px-1 text-[11px] font-bold text-[#1A1A1A]">
                {cartCount}
              </span>
            </button>

            {/* Two Curved Lines Hamburger Icon */}
            <button
              type="button"
              onClick={openMenu}
              aria-label="Open navigation menu"
              aria-expanded={isMenuOpen}
              className="group inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#0F5132]/20 bg-white/80 transition-colors hover:border-[#0F5132] hover:bg-[#0F5132]"
            >
              <svg
                viewBox="0 0 28 20"
                className="h-5 w-6 stroke-[#0F5132] group-hover:stroke-[#FBF7E9] transition-colors"
                fill="none"
                strokeWidth="1.8"
                strokeLinecap="round"
              >
                <path d="M3 6 Q 14 2, 25 6" />
                <path d="M3 14 Q 14 18, 25 14" />
              </svg>
            </button>
          </div>
        </div>
      </header>

      {/* Full-Screen Staggered Serif Menu */}
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Site Navigation"
        className={`fixed inset-0 z-[70] flex flex-col justify-between bg-[#0F5132] text-[#FBF7E9] px-6 py-8 sm:px-14 sm:py-12 transition-all duration-500 ${
          isMenuOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
      >
        <div className="flex items-center justify-between">
          <div className="relative h-14 w-16 shadow-sm">
            <Image
              src="/standard-logo.png"
              alt="Standard Tea"
              fill
              className="object-cover"
            />
          </div>
          <button
            type="button"
            onClick={closeMenu}
            aria-label="Close menu"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#FBF7E9]/30 text-[#FBF7E9] transition-colors hover:bg-[#F2B705] hover:text-[#1A1A1A] hover:border-[#F2B705]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav className="my-auto flex flex-col gap-4 sm:gap-6">
          {[
            { label: "Home", href: "#hero" },
            { label: "Tea Collections", href: "#collections" },
            { label: "Signature Packets", href: "#products" },
            { label: "Our Heritage", href: "#about" },
            { label: "Crafted in Every Pour", href: "#videos" },
            { label: "Contact Us", href: "#footer" },
          ].map((item, index) => (
            <Link
              key={item.label}
              href={item.href}
              onClick={closeMenu}
              style={{
                transitionDelay: isMenuOpen ? `${index * 65}ms` : "0ms",
              }}
              className={`group flex items-center justify-between border-b border-[#FBF7E9]/15 pb-3 font-serif text-3xl sm:text-5xl md:text-6xl font-light tracking-tight transition-all duration-500 ${
                isMenuOpen
                  ? "translate-y-0 opacity-100"
                  : "translate-y-6 opacity-0"
              } hover:text-[#F2B705]`}
            >
              <span>{item.label}</span>
              <ArrowUpRight className="h-6 w-6 sm:h-8 sm:w-8 opacity-40 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:opacity-100" />
            </Link>
          ))}
        </nav>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs tracking-[0.2em] uppercase text-[#FBF7E9]/70">
          <span>Setting the Standard in Tea · Since 1983</span>
          <span>+92 (333) 208 0094 · customer.care@standardtea.com.pk</span>
        </div>
      </div>
    </>
  );
}
