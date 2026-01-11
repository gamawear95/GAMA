'use client';

import Link from 'next/link';
import { useCart } from '@/context/CartContext';

export default function Navbar() {
  const { getTotalItems } = useCart();
  const totalItems = getTotalItems();

  return (
    <nav className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center gap-8">
            <Link href="/" className="text-2xl font-bold text-[#222]">
              נעליים אונליין
            </Link>
            <div className="hidden md:flex gap-6">
              <Link
                href="/"
                className="text-[#666] hover:text-[#222] px-3 py-2 rounded-md text-sm font-medium transition-colors"
              >
                דף הבית
              </Link>
              <Link
                href="/shop"
                className="text-[#666] hover:text-[#222] px-3 py-2 rounded-md text-sm font-medium transition-colors"
              >
                חנות
              </Link>
              <Link
                href="/about"
                className="text-[#666] hover:text-[#222] px-3 py-2 rounded-md text-sm font-medium transition-colors"
              >
                אודות
              </Link>
              <Link
                href="/contact"
                className="text-[#666] hover:text-[#222] px-3 py-2 rounded-md text-sm font-medium transition-colors"
              >
                צור קשר
              </Link>
            </div>
          </div>
          <Link
            href="/cart"
            className="relative flex items-center gap-2 text-[#666] hover:text-[#222] transition-colors"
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
            <span className="hidden md:inline">עגלה</span>
          </Link>
        </div>
      </div>
    </nav>
  );
}

