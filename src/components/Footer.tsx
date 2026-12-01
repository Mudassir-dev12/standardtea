"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Phone,
  Mail,
  ArrowUp,
  Check,
} from "lucide-react";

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

function FacebookIcon({ className = "h-4 w-4" }: { className?: string }) {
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
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 450);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
    setTimeout(() => setSubscribed(false), 3500);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      <footer
        id="footer"
        className="border-t border-[#0F5132]/15 bg-[#0F5132] text-[#FBF7E9]"
      >
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-8 sm:py-14">
          <div className="grid grid-cols-2 gap-8 md:grid-cols-2 lg:grid-cols-12">
            {/* Brand Column */}
            <div className="col-span-2 lg:col-span-4">
              <div className="relative h-16 w-20 shadow-sm">
                <Image
                  src="/standard-logo.png"
                  alt="Standard Tea Pakistan"
                  fill
                  className="object-cover"
                />
              </div>
              <p className="mt-5 max-w-sm text-sm leading-relaxed text-[#FBF7E9]/80">
                Setting the Standard in Tea since 1983. Bringing Pakistan&apos;s
                finest black, green, cardamom, and Kashmiri chai blends straight to
                your doorstep.
              </p>

              <div className="mt-6 space-y-2.5 text-sm text-[#FBF7E9]/90">
                <a
                  href="tel:+923332080094"
                  className="flex items-center gap-2.5 transition-colors hover:text-[#F2B705]"
                >
                  <Phone className="h-4 w-4 text-[#F2B705]" />
                  <span>+92 (333) 208 0094</span>
                </a>
                <a
                  href="mailto:customer.care@standardtea.com.pk"
                  className="flex items-center gap-2.5 transition-colors hover:text-[#F2B705]"
                >
                  <Mail className="h-4 w-4 text-[#F2B705]" />
                  <span>customer.care@standardtea.com.pk</span>
                </a>
              </div>
            </div>

            {/* Links Columns */}
            <div className="col-span-1 lg:col-span-2">
              <h3 className="font-serif text-xl font-semibold text-[#F2B705]">
                About
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-[#FBF7E9]/80">
                <li>
                  <Link href="#about" className="hover:text-[#F2B705] transition-colors">
                    Our Story (1983)
                  </Link>
                </li>
                <li>
                  <Link href="#collections" className="hover:text-[#F2B705] transition-colors">
                    Tea Collections
                  </Link>
                </li>
                <li>
                  <Link href="#products" className="hover:text-[#F2B705] transition-colors">
                    Signature Blends
                  </Link>
                </li>
                <li>
                  <Link href="#videos" className="hover:text-[#F2B705] transition-colors">
                    Tea Stories
                  </Link>
                </li>
              </ul>
            </div>

            <div className="col-span-1 lg:col-span-2">
              <h3 className="font-serif text-xl font-semibold text-[#F2B705]">
                Our Company
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-[#FBF7E9]/80">
                <li>
                  <Link href="#about" className="hover:text-[#F2B705] transition-colors">
                    Quality Assurance
                  </Link>
                </li>
                <li>
                  <Link href="#products" className="hover:text-[#F2B705] transition-colors">
                    Bundle Offers
                  </Link>
                </li>
                <li>
                  <Link href="#footer" className="hover:text-[#F2B705] transition-colors">
                    Wholesale Inquiries
                  </Link>
                </li>
                <li>
                  <Link href="#footer" className="hover:text-[#F2B705] transition-colors">
                    Careers
                  </Link>
                </li>
              </ul>
            </div>

            <div className="col-span-2 lg:col-span-4">
              <h3 className="font-serif text-xl font-semibold text-[#F2B705]">
                Customer Care &amp; Newsletter
              </h3>
              <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-xs uppercase tracking-wider text-[#FBF7E9]/75">
                <li>
                  <Link href="#footer" className="hover:text-[#F2B705]">
                    Shipping Policy
                  </Link>
                </li>
                <li>
                  <Link href="#footer" className="hover:text-[#F2B705]">
                    Returns
                  </Link>
                </li>
                <li>
                  <Link href="#footer" className="hover:text-[#F2B705]">
                    FAQs
                  </Link>
                </li>
              </ul>

              <p className="mt-5 text-sm text-[#FBF7E9]/80">
                Join our tea circle for 10% off your first order and seasonal
                harvest updates.
              </p>

              <form onSubmit={handleSubscribe} className="mt-3 flex gap-2">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  aria-label="Email address for newsletter"
                  className="w-full rounded-full border border-[#FBF7E9]/25 bg-white/10 px-4 py-2.5 text-sm text-[#FBF7E9] placeholder:text-[#FBF7E9]/50 focus:border-[#F2B705] focus:outline-none"
                />
                <button
                  type="submit"
                  className="shrink-0 rounded-full bg-[#F2B705] px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-[#1A1A1A] transition-colors hover:bg-[#FBF7E9]"
                >
                  {subscribed ? <Check className="h-4 w-4" /> : "Join"}
                </button>
              </form>
              {subscribed && (
                <p className="mt-2 text-xs text-[#F2B705]">
                  Welcome! Check your inbox for code SIPMORE.
                </p>
              )}

              {/* Social Icons */}
              <div className="mt-6 flex items-center gap-3">
                <Link
                  href="https://www.instagram.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#FBF7E9]/25 text-[#FBF7E9] transition-colors hover:border-[#F2B705] hover:bg-[#F2B705] hover:text-[#1A1A1A]"
                >
                  <InstagramIcon className="h-4 w-4" />
                </Link>
                <Link
                  href="https://www.facebook.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#FBF7E9]/25 text-[#FBF7E9] transition-colors hover:border-[#F2B705] hover:bg-[#F2B705] hover:text-[#1A1A1A]"
                >
                  <FacebookIcon className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="mt-8 flex flex-col items-center justify-between gap-3 border-t border-[#FBF7E9]/15 pt-6 text-xs text-[#FBF7E9]/65 sm:mt-12 sm:flex-row">
            <p>© {new Date().getFullYear()} Standard Tea Pvt Ltd. All rights reserved.</p>
            <p className="tracking-[0.2em] uppercase">Made in Pakistan · Since 1983</p>
          </div>
        </div>
      </footer>

      {/* Floating Back-to-Top Button (Bottom Right) */}
      <button
        type="button"
        onClick={scrollToTop}
        aria-label="Back to top"
        className={`fixed bottom-5 right-5 z-40 inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#F2B705] text-[#1A1A1A] shadow-lg transition-all duration-300 hover:bg-[#0F5132] hover:text-[#FBF7E9] ${
          showTop
            ? "translate-y-0 opacity-100 pointer-events-auto"
            : "translate-y-4 opacity-0 pointer-events-none"
        }`}
      >
        <ArrowUp className="h-5 w-5" />
      </button>
    </>
  );
}
