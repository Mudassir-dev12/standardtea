"use client";

import { useRef } from "react";
import Image from "next/image";
import { Star, ShoppingBag, Eye, ChevronLeft, ChevronRight } from "lucide-react";
import { useStore } from "@/context/StoreContext";

export default function ProductCarousel() {
  const { products, addToCart, openQuickView } = useStore();
  const trackRef = useRef<HTMLDivElement>(null);

  const scrollTrack = (direction: "left" | "right") => {
    if (!trackRef.current) return;
    const offset = direction === "left" ? -340 : 340;
    trackRef.current.scrollBy({ left: offset, behavior: "smooth" });
  };

  return (
    <section
      id="products"
      className="relative bg-[#FBF7E9] py-10 sm:py-14"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        {/* Heading Row */}
        <div className="mb-6 flex flex-col items-center text-center gap-2">
          <div>
            <h2 className="font-serif text-3xl sm:text-5xl font-semibold leading-tight text-[#1A1A1A]">
              Premium Tea Packets – Pakistan&apos;s Trusted Chai Brand
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-[#1A1A1A]/70">
              Pakistan&apos;s favorite chai brand, now at your doorstep — explore our full range of tea blends
            </p>
          </div>
        </div>

        {/* Horizontal Scroll-Snap Carousel with Left & Right Slider Buttons on All Devices */}
        <div className="relative">
          <button
            type="button"
            onClick={() => scrollTrack("left")}
            aria-label="Scroll products left"
            className="absolute left-1 sm:left-2 top-1/2 -translate-y-1/2 z-20 inline-flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-full border border-[#0F5132]/25 bg-white/95 text-[#0F5132] shadow-md backdrop-blur-xs transition-colors hover:bg-[#0F5132] hover:text-[#FBF7E9]"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          <button
            type="button"
            onClick={() => scrollTrack("right")}
            aria-label="Scroll products right"
            className="absolute right-1 sm:right-2 top-1/2 -translate-y-1/2 z-20 inline-flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-full border border-[#0F5132]/25 bg-white/95 text-[#0F5132] shadow-md backdrop-blur-xs transition-colors hover:bg-[#0F5132] hover:text-[#FBF7E9]"
          >
            <ChevronRight className="h-5 w-5" />
          </button>

          <div
            ref={trackRef}
            className="no-scrollbar flex gap-6 overflow-x-auto px-2 pb-6 snap-x snap-mandatory scroll-smooth"
          >
          {products.map((product) => (
            <article
              key={product.id}
              className="group relative flex w-[290px] sm:w-[310px] shrink-0 snap-start flex-col overflow-hidden rounded-[28px] bg-white shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl"
            >
              {/* Clean White Visual Area matching SKU packshots */}
              <div className="relative flex h-64 items-center justify-center bg-white p-5 overflow-hidden border-b border-[#0F5132]/8">
                {product.discountBadge && (
                  <span className="absolute left-4 top-4 z-10 rounded-full bg-[#F2B705] px-3 py-1 text-[11px] font-bold tracking-wider text-[#1A1A1A] shadow-xs">
                    {product.discountBadge}
                  </span>
                )}

                <button
                  type="button"
                  onClick={() => openQuickView(product)}
                  aria-label={`Quick view ${product.name}`}
                  className="absolute right-4 top-4 z-10 inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#FBF7E9] text-[#1A1A1A] opacity-90 shadow-xs transition-all hover:bg-[#F2B705] hover:opacity-100"
                >
                  <Eye className="h-4 w-4" />
                </button>

                <div className="relative h-56 w-56 transition-transform duration-500 ease-out group-hover:scale-105">
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    className="object-contain"
                  />
                </div>
              </div>

              {/* Card Body */}
              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <div className="flex items-center justify-between text-xs text-[#5A2D1B]/75">
                    <span className="uppercase tracking-wider font-medium">
                      {product.category}
                    </span>
                    <span className="flex items-center gap-1 font-semibold text-[#1A1A1A]">
                      <Star className="h-3.5 w-3.5 fill-[#F2B705] text-[#F2B705]" />
                      {product.rating}
                    </span>
                  </div>

                  <h3 className="mt-1.5 font-serif text-2xl font-semibold leading-snug text-[#1A1A1A]">
                    {product.name}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#1A1A1A]/65 line-clamp-2">
                    {product.tagline}
                  </p>
                </div>

                <div className="mt-5">
                  <div className="flex items-baseline gap-2.5">
                    <span className="font-serif text-2xl font-bold text-[#0F5132]">
                      Rs. {product.price.toLocaleString()}
                    </span>
                    {product.oldPrice && (
                      <span className="text-xs text-[#1A1A1A]/40 line-through">
                        Rs. {product.oldPrice.toLocaleString()}
                      </span>
                    )}
                    <span className="ml-auto text-[11px] font-medium text-[#5A2D1B]/70">
                      {product.weight}
                    </span>
                  </div>

                  <div className="mt-4 flex gap-2">
                    <button
                      type="button"
                      onClick={() => addToCart(product)}
                      className="flex flex-1 items-center justify-center gap-2 rounded-full bg-[#0F5132] py-2.5 px-4 text-xs font-semibold uppercase tracking-[0.16em] text-[#FBF7E9] transition-colors hover:bg-[#5A2D1B]"
                    >
                      <ShoppingBag className="h-3.5 w-3.5" />
                      Add to Cart
                    </button>
                    <button
                      type="button"
                      onClick={() => openQuickView(product)}
                      className="rounded-full border border-[#0F5132]/25 px-3.5 py-2.5 text-[11px] font-semibold uppercase tracking-wider text-[#0F5132] transition-colors hover:border-[#0F5132] hover:bg-[#0F5132]/5"
                    >
                      Options
                    </button>
                  </div>
                </div>
              </div>
            </article>
          ))}
          </div>
        </div>
      </div>
    </section>
  );
}
