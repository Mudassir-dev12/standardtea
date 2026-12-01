"use client";

import { useState } from "react";
import Image from "next/image";
import { Search, X } from "lucide-react";
import { useStore } from "@/context/StoreContext";

export default function SearchModal() {
  const { isSearchOpen, closeSearch, products, openQuickView } = useStore();
  const [query, setQuery] = useState("");

  if (!isSearchOpen) return null;

  const filtered = products.filter(
    (p) =>
      p.name.toLowerCase().includes(query.toLowerCase()) ||
      p.category.toLowerCase().includes(query.toLowerCase()) ||
      p.tagline.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Search teas"
      className="fixed inset-0 z-[85] flex items-start justify-center bg-black/50 pt-20 px-4 backdrop-blur-xs"
      onClick={closeSearch}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-2xl overflow-hidden rounded-3xl bg-[#FBF7E9] p-6 shadow-2xl"
      >
        <div className="flex items-center gap-3 border-b border-[#0F5132]/15 pb-3">
          <Search className="h-5 w-5 text-[#0F5132]" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search Danedar, Prime Mixture, Elaichi, Chocolate..."
            className="w-full bg-transparent text-base text-[#1A1A1A] placeholder:text-[#1A1A1A]/45 focus:outline-none"
          />
          <button
            type="button"
            onClick={closeSearch}
            aria-label="Close search"
            className="rounded-full p-1.5 text-[#1A1A1A]/60 hover:bg-[#0F5132]/10"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-4 max-h-80 space-y-2.5 overflow-y-auto">
          {filtered.length === 0 ? (
            <p className="py-8 text-center text-sm text-[#1A1A1A]/60">
              No blends found matching &ldquo;{query}&rdquo;.
            </p>
          ) : (
            filtered.map((product) => (
              <button
                key={product.id}
                type="button"
                onClick={() => {
                  closeSearch();
                  openQuickView(product);
                }}
                className="flex w-full items-center gap-4 rounded-2xl p-2.5 text-left transition-colors hover:bg-[#0F5132]/8"
              >
                <div
                  className="relative h-14 w-14 shrink-0 overflow-hidden rounded-xl"
                  style={{ background: product.gradient }}
                >
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="flex-1">
                  <p className="font-serif text-lg font-semibold text-[#1A1A1A]">
                    {product.name}
                  </p>
                  <p className="text-xs text-[#5A2D1B]/75">{product.tagline}</p>
                </div>
                <span className="text-sm font-bold text-[#0F5132]">
                  Rs. {product.price.toLocaleString()}
                </span>
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
