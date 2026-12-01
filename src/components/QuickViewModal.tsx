"use client";

import Image from "next/image";
import { useState, useEffect } from "react";
import { X, Star, ShoppingBag, Check } from "lucide-react";
import { useStore } from "@/context/StoreContext";

export default function QuickViewModal() {
  const { quickViewProduct, closeQuickView, addToCart } = useStore();
  const [selectedVariant, setSelectedVariant] = useState("");
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    if (quickViewProduct) {
      setSelectedVariant(quickViewProduct.variants[0] || quickViewProduct.weight);
      setQuantity(1);
    }
  }, [quickViewProduct]);

  if (!quickViewProduct) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Quick view ${quickViewProduct.name}`}
      className="fixed inset-0 z-[85] flex items-center justify-center bg-black/55 p-4 backdrop-blur-xs"
      onClick={closeQuickView}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative grid w-full max-w-3xl overflow-hidden rounded-3xl bg-[#FBF7E9] shadow-2xl md:grid-cols-2"
      >
        <button
          type="button"
          onClick={closeQuickView}
          aria-label="Close quick view"
          className="absolute right-4 top-4 z-10 inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-[#1A1A1A] shadow-sm transition-colors hover:bg-[#0F5132] hover:text-[#FBF7E9]"
        >
          <X className="h-4 w-4" />
        </button>

        {/* Left Visual */}
        <div
          className="relative flex min-h-72 items-center justify-center p-8"
          style={{ background: quickViewProduct.gradient }}
        >
          {quickViewProduct.discountBadge && (
            <span className="absolute left-5 top-5 rounded-full bg-[#F2B705] px-3 py-1 text-xs font-bold text-[#1A1A1A]">
              {quickViewProduct.discountBadge}
            </span>
          )}
          <div className="relative h-64 w-64 overflow-hidden rounded-2xl shadow-2xl animate-float-soft">
            <Image
              src={quickViewProduct.image}
              alt={quickViewProduct.name}
              fill
              className="object-cover"
            />
          </div>
        </div>

        {/* Right Details */}
        <div className="flex flex-col justify-between p-6 sm:p-8">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#0F5132]">
              {quickViewProduct.category}
            </p>
            <h3 className="mt-1 font-serif text-3xl font-semibold text-[#1A1A1A]">
              {quickViewProduct.name}
            </h3>

            <div className="mt-2 flex items-center gap-2 text-xs text-[#5A2D1B]">
              <div className="flex items-center gap-0.5 text-[#F2B705]">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-3.5 w-3.5 fill-current" />
                ))}
              </div>
              <span className="font-semibold">{quickViewProduct.rating}</span>
              <span className="opacity-70">({quickViewProduct.reviewsCount} reviews)</span>
            </div>

            <div className="mt-4 flex items-baseline gap-3">
              <span className="font-serif text-3xl font-bold text-[#0F5132]">
                Rs. {quickViewProduct.price.toLocaleString()}
              </span>
              {quickViewProduct.oldPrice && (
                <span className="text-sm text-[#1A1A1A]/45 line-through">
                  Rs. {quickViewProduct.oldPrice.toLocaleString()}
                </span>
              )}
            </div>

            <p className="mt-4 text-sm leading-relaxed text-[#1A1A1A]/75">
              {quickViewProduct.description}
            </p>

            {/* Variants */}
            <div className="mt-5">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#1A1A1A]/70">
                Select Pack Size
              </p>
              <div className="mt-2 flex flex-wrap gap-2">
                {quickViewProduct.variants.map((variant) => {
                  const active = selectedVariant === variant;
                  return (
                    <button
                      key={variant}
                      type="button"
                      onClick={() => setSelectedVariant(variant)}
                      className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-medium transition-all ${
                        active
                          ? "border-[#0F5132] bg-[#0F5132] text-[#FBF7E9]"
                          : "border-[#0F5132]/25 bg-white text-[#1A1A1A] hover:border-[#0F5132]"
                      }`}
                    >
                      {active && <Check className="h-3 w-3" />}
                      {variant}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="mt-6 flex items-center gap-3">
            <div className="inline-flex items-center rounded-full border border-[#0F5132]/25 bg-white px-2 py-1.5">
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                className="px-2 text-sm font-bold text-[#0F5132]"
              >
                -
              </button>
              <span className="min-w-6 text-center text-sm font-semibold">{quantity}</span>
              <button
                type="button"
                onClick={() => setQuantity((q) => q + 1)}
                className="px-2 text-sm font-bold text-[#0F5132]"
              >
                +
              </button>
            </div>

            <button
              type="button"
              onClick={() => {
                addToCart(quickViewProduct, selectedVariant, quantity);
                closeQuickView();
              }}
              className="flex flex-1 items-center justify-center gap-2 rounded-full bg-[#0F5132] px-6 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#FBF7E9] transition-colors hover:bg-[#5A2D1B]"
            >
              <ShoppingBag className="h-4 w-4" />
              Add to Cart
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
