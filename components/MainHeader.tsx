"use client";

import { useState } from "react";
import Link from "next/link";
import { useCart } from "@/context/CartContext";

export default function MainHeader() {
  const [isOpen, setIsOpen] = useState(false);
  const { getTotalItems } = useCart();
  const totalItems = getTotalItems();

  return (
    <>
      <header className="relative z-20 w-full border-b border-neutral-200 bg-white sticky top-0">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
          {/* RIGHT side (visually, in RTL): hamburger + cart */}
          <div className="flex items-center gap-4">
            {/* Hamburger button */}
            <button
              type="button"
              aria-label="Open menu"
              className="flex h-8 w-8 flex-col items-center justify-center gap-[3px]"
              onClick={() => setIsOpen(true)}
            >
              <span className="h-[2px] w-6 bg-black" />
              <span className="h-[2px] w-6 bg-black" />
              <span className="h-[2px] w-6 bg-black" />
            </button>

            {/* Cart icon */}
            <Link
              href="/cart"
              className="relative flex items-center gap-2 text-[#666] hover:text-[#222] transition-colors"
              aria-label="Shopping cart"
            >
              <div className="relative">
                <svg
                  className="w-6 h-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
                  />
                </svg>
                {totalItems > 0 && (
                  <span className="absolute -top-2 -left-2 flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-white text-xs font-bold">
                    {totalItems}
                  </span>
                )}
              </div>
              <span className="hidden md:inline">Cart</span>
            </Link>
          </div>

          {/* LEFT side: store name / logo */}
          <Link href="/" className="text-xl font-bold tracking-wide text-[#222]">
            Shoes Online
          </Link>
        </div>
      </header>

      {/* Side panel menu (Zara-style) */}
      {isOpen && (
        <>
          {/* Backdrop overlay */}
          <div
            className="fixed inset-0 z-30 bg-black/50"
            onClick={() => setIsOpen(false)}
          />
          
          {/* Side panel */}
          <div className="fixed right-0 top-0 h-full w-1/3 min-w-[320px] max-w-md z-40 bg-white shadow-lg">
            <div className="flex h-full flex-col px-6 py-6 overflow-y-auto">
              {/* Top row: logo + close button */}
              <div className="mb-10 flex items-center justify-between">
                <Link
                  href="/"
                  className="text-3xl font-bold tracking-[0.2em] text-[#222]"
                  onClick={() => setIsOpen(false)}
                >
                  Shoes Online
                </Link>

                <button
                  type="button"
                  aria-label="Close menu"
                  className="flex h-10 w-10 items-center justify-center border border-black"
                  onClick={() => setIsOpen(false)}
                >
                  <span className="relative block h-4 w-4">
                    <span className="absolute inset-x-0 top-1/2 h-[2px] -translate-y-1/2 rotate-45 bg-black" />
                    <span className="absolute inset-x-0 top-1/2 h-[2px] -translate-y-1/2 -rotate-45 bg-black" />
                  </span>
                </button>
              </div>

              {/* Menu content – brands list */}
              <div className="flex flex-1 flex-col gap-8">
                {/* "All shoes" section */}
                <div>
                  <p className="mb-4 text-xs uppercase tracking-[0.25em] text-neutral-500">
                    Category
                  </p>
                  <Link
                    href="/shop"
                    className="text-2xl font-semibold hover:underline text-[#222]"
                    onClick={() => setIsOpen(false)}
                  >
                    All Shoes
                  </Link>
                </div>

                {/* Brands section */}
                <div>
                  <p className="mb-4 text-xs uppercase tracking-[0.25em] text-neutral-500">
                    Brands
                  </p>
                  <ul className="space-y-3 text-lg">
                    <li>
                      <Link
                        href="/shop?brand=נייק"
                        className="hover:underline text-[#222]"
                        onClick={() => setIsOpen(false)}
                      >
                        Nike
                      </Link>
                    </li>
                    <li>
                      <Link
                        href="/shop?brand=אדידס"
                        className="hover:underline text-[#222]"
                        onClick={() => setIsOpen(false)}
                      >
                        Adidas
                      </Link>
                    </li>
                    <li>
                      <Link
                        href="/shop?brand=ניו באלאנס"
                        className="hover:underline text-[#222]"
                        onClick={() => setIsOpen(false)}
                      >
                        New Balance
                      </Link>
                    </li>
                    <li>
                      <Link
                        href="/shop?brand=אסיקס"
                        className="hover:underline text-[#222]"
                        onClick={() => setIsOpen(false)}
                      >
                        Asics
                      </Link>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </>
      )}
    </>
  );
}

