"use client";

import Image from "next/image";
import { X, Plus, Minus, Trash2, ShoppingBag, Check } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { useState } from "react";

export default function CartDrawer() {
  const {
    cart,
    cartCount,
    cartSubtotal,
    isCartOpen,
    closeCart,
    updateQuantity,
    removeFromCart,
    clearCart,
  } = useStore();
  const [checkedOut, setCheckedOut] = useState(false);

  const handleCheckout = () => {
    setCheckedOut(true);
    setTimeout(() => {
      clearCart();
      setCheckedOut(false);
      closeCart();
    }, 2000);
  };

  return (
    <>
      {/* Backdrop */}
      <div
        onClick={closeCart}
        aria-hidden="true"
        className={`fixed inset-0 z-[75] bg-black/45 backdrop-blur-xs transition-opacity duration-300 ${
          isCartOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      />

      {/* Drawer Panel */}
      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Shopping Cart"
        className={`fixed top-0 right-0 z-[80] flex h-full w-full max-w-md flex-col bg-[#FBF7E9] text-[#1A1A1A] shadow-2xl transition-transform duration-400 ease-out ${
          isCartOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between border-b border-[#0F5132]/15 px-6 py-5">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="h-5 w-5 text-[#0F5132]" />
            <h2 className="font-serif text-2xl font-semibold tracking-tight">
              Your Tea Bag ({cartCount})
            </h2>
          </div>
          <button
            type="button"
            onClick={closeCart}
            aria-label="Close cart"
            className="rounded-full p-2 text-[#1A1A1A]/70 transition-colors hover:bg-[#0F5132]/10 hover:text-[#0F5132]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto px-6 py-5">
          {checkedOut ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-[#0F5132] text-[#FBF7E9]">
                <Check className="h-8 w-8 text-[#F2B705]" />
              </div>
              <h3 className="font-serif text-2xl font-semibold text-[#0F5132]">
                Order Received!
              </h3>
              <p className="mt-2 max-w-xs text-sm text-[#1A1A1A]/70">
                Thank you for choosing Standard Tea. Your freshly packed chai is being prepared.
              </p>
            </div>
          ) : cart.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <ShoppingBag className="mb-4 h-12 w-12 text-[#0F5132]/30" />
              <p className="font-serif text-2xl text-[#1A1A1A]">Your bag is empty</p>
              <p className="mt-1.5 text-sm text-[#1A1A1A]/60">
                Explore our signature Pakistani blends and cardamom packs.
              </p>
              <button
                type="button"
                onClick={closeCart}
                className="mt-6 rounded-full bg-[#0F5132] px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#FBF7E9] transition-colors hover:bg-[#5A2D1B]"
              >
                Browse Teas
              </button>
            </div>
          ) : (
            <ul className="space-y-4">
              {cart.map((item) => (
                <li
                  key={`${item.product.id}-${item.variant}`}
                  className="flex gap-4 rounded-2xl border border-[#0F5132]/10 bg-white/70 p-3.5 shadow-xs"
                >
                  <div
                    className="relative h-24 w-20 shrink-0 overflow-hidden rounded-xl"
                    style={{ background: item.product.gradient }}
                  >
                    <Image
                      src={item.product.image}
                      alt={item.product.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="flex flex-1 flex-col justify-between">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h3 className="font-serif text-lg font-semibold leading-tight">
                          {item.product.name}
                        </h3>
                        <p className="text-xs text-[#5A2D1B]/80 mt-0.5">{item.variant}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeFromCart(item.product.id, item.variant)}
                        aria-label={`Remove ${item.product.name}`}
                        className="text-[#1A1A1A]/40 transition-colors hover:text-red-600"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>

                    <div className="mt-3 flex items-center justify-between">
                      <div className="inline-flex items-center rounded-full border border-[#0F5132]/20 bg-[#FBF7E9] px-1.5 py-0.5">
                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(item.product.id, item.variant, item.quantity - 1)
                          }
                          aria-label="Decrease quantity"
                          className="p-1 text-[#0F5132] hover:opacity-70"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="min-w-6 text-center text-xs font-semibold">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(item.product.id, item.variant, item.quantity + 1)
                          }
                          aria-label="Increase quantity"
                          className="p-1 text-[#0F5132] hover:opacity-70"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>

                      <span className="text-sm font-bold text-[#0F5132]">
                        Rs. {(item.product.price * item.quantity).toLocaleString()}
                      </span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Footer Subtotal & Checkout */}
        {cart.length > 0 && !checkedOut && (
          <div className="border-t border-[#0F5132]/15 bg-white/80 px-6 py-5 backdrop-blur-sm">
            <div className="flex items-center justify-between text-sm">
              <span className="text-[#1A1A1A]/70">Delivery across Pakistan</span>
              <span className="font-medium text-[#0F5132]">Free</span>
            </div>
            <div className="mt-2 flex items-center justify-between">
              <span className="font-serif text-xl font-semibold">Subtotal</span>
              <span className="font-serif text-2xl font-bold text-[#0F5132]">
                Rs. {cartSubtotal.toLocaleString()}
              </span>
            </div>
            <button
              type="button"
              onClick={handleCheckout}
              className="mt-4 w-full rounded-full bg-[#0F5132] py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#FBF7E9] shadow-md transition-all hover:bg-[#5A2D1B]"
            >
              Proceed to Checkout
            </button>
          </div>
        )}
      </aside>
    </>
  );
}
