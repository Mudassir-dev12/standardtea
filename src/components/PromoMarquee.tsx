"use client";

export default function PromoMarquee() {
  const text =
    "Flat 10% OFF Storewide • Use Code SIPMORE • Free Nationwide Delivery • Setting the Standard in Tea Since 1983 • ";

  return (
    <div
      aria-label="Promotional offers"
      className="relative w-full overflow-hidden bg-[#F2B705] py-3.5 text-[#1A1A1A]"
    >
      <div className="animate-marquee whitespace-nowrap">
        <span className="mx-4 text-xs sm:text-sm font-bold uppercase tracking-[0.25em]">
          {text}
        </span>
        <span className="mx-4 text-xs sm:text-sm font-bold uppercase tracking-[0.25em]">
          {text}
        </span>
        <span className="mx-4 text-xs sm:text-sm font-bold uppercase tracking-[0.25em]">
          {text}
        </span>
        <span className="mx-4 text-xs sm:text-sm font-bold uppercase tracking-[0.25em]">
          {text}
        </span>
      </div>
    </div>
  );
}
