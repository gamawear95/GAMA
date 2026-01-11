'use client';

import { useState, useMemo } from 'react';
import { products } from '@/data/products';
import ProductCard from '@/components/ProductCard';
import { Product, Gender } from '@/types';

export default function Shop() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedGender, setSelectedGender] = useState<Gender>('כל המינים');
  const [selectedBrand, setSelectedBrand] = useState<string>('כל המותגים');
  const [selectedCategory, setSelectedCategory] = useState<string>('כל הקטגוריות');
  const [selectedSize, setSelectedSize] = useState<number | null>(null);
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 1000]);

  const brands = Array.from(new Set(products.map((p) => p.brand)));
  const categories = Array.from(new Set(products.map((p) => p.category)));
  const allSizes = Array.from(
    new Set(products.flatMap((p) => p.sizes))
  ).sort((a, b) => a - b);

  const maxPrice = Math.max(...products.map((p) => p.price));

  const filteredProducts = useMemo(() => {
    return products.filter((product: Product) => {
      // Text search
      if (
        searchQuery &&
        !product.name.toLowerCase().includes(searchQuery.toLowerCase()) &&
        !product.brand.toLowerCase().includes(searchQuery.toLowerCase())
      ) {
        return false;
      }

      // Brand filter
      if (selectedBrand !== 'כל המותגים' && product.brand !== selectedBrand) {
        return false;
      }

      // Category filter
      if (
        selectedCategory !== 'כל הקטגוריות' &&
        product.category !== selectedCategory
      ) {
        return false;
      }

      // Size filter
      if (selectedSize !== null && !product.sizes.includes(selectedSize)) {
        return false;
      }

      // Price range filter
      if (product.price < priceRange[0] || product.price > priceRange[1]) {
        return false;
      }

      // Gender filter (simplified - in real app would be product property)
      // For now, we'll skip this as products don't have gender field

      return true;
    });
  }, [
    searchQuery,
    selectedBrand,
    selectedCategory,
    selectedSize,
    priceRange,
  ]);

  return (
    <div className="min-h-screen bg-warm-bg py-8">
      <div className="mx-auto max-w-6xl px-4 py-8">
        <h1 className="text-3xl font-bold text-warm-text-dark mb-8">Our Shoes Collection</h1>

        {/* Filters bar */}
        <div className="mb-6 rounded-xl bg-white p-4 shadow-sm">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
            {/* Search */}
            <div className="lg:col-span-2">
              <label className="block text-sm font-medium text-warm-text-medium mb-2">
                חיפוש
              </label>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="חפש נעליים..."
                className="w-full px-3 py-2 border border-warm-taupe-light/40 rounded-md focus:outline-none focus:ring-2 focus:ring-warm-taupe-light bg-warm-white"
              />
            </div>

            {/* Brand Filter */}
            <div>
              <label className="block text-sm font-medium text-warm-text-medium mb-2">
                מותג
              </label>
              <select
                value={selectedBrand}
                onChange={(e) => setSelectedBrand(e.target.value)}
                className="w-full px-3 py-2 border border-warm-taupe-light/40 rounded-md focus:outline-none focus:ring-2 focus:ring-warm-taupe-light bg-warm-white"
              >
                <option>כל המותגים</option>
                {brands.map((brand) => (
                  <option key={brand} value={brand}>
                    {brand}
                  </option>
                ))}
              </select>
            </div>

            {/* Category Filter */}
            <div>
              <label className="block text-sm font-medium text-warm-text-medium mb-2">
                קטגוריה
              </label>
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="w-full px-3 py-2 border border-warm-taupe-light/40 rounded-md focus:outline-none focus:ring-2 focus:ring-warm-taupe-light bg-warm-white"
              >
                <option>כל הקטגוריות</option>
                {categories.map((category) => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>
            </div>

            {/* Size Filter */}
            <div>
              <label className="block text-sm font-medium text-warm-text-medium mb-2">
                מידה
              </label>
              <select
                value={selectedSize || ''}
                onChange={(e) =>
                  setSelectedSize(
                    e.target.value ? parseInt(e.target.value) : null
                  )
                }
                className="w-full px-3 py-2 border border-warm-taupe-light/40 rounded-md focus:outline-none focus:ring-2 focus:ring-warm-taupe-light bg-warm-white"
              >
                <option value="">כל המידות</option>
                {allSizes.map((size) => (
                  <option key={size} value={size}>
                    {size}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Price Range and Clear Filters Row */}
          <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4 items-end">
            {/* Price Range */}
            <div className="max-w-[180px]">
              <label className="block text-sm font-medium text-warm-text-medium mb-2">
                טווח מחירים: ₪{priceRange[0]} - ₪{priceRange[1]}
              </label>
              <div className="space-y-2">
                <input
                  type="range"
                  min="0"
                  max={maxPrice}
                  value={priceRange[0]}
                  onChange={(e) =>
                    setPriceRange([parseInt(e.target.value), priceRange[1]])
                  }
                  className="w-full"
                />
                <input
                  type="range"
                  min="0"
                  max={maxPrice}
                  value={priceRange[1]}
                  onChange={(e) =>
                    setPriceRange([priceRange[0], parseInt(e.target.value)])
                  }
                  className="w-full"
                />
              </div>
            </div>

            {/* Clear Filters */}
            <div>
              <button
                onClick={() => {
                  setSearchQuery('');
                  setSelectedBrand('כל המותגים');
                  setSelectedCategory('כל הקטגוריות');
                  setSelectedSize(null);
                  setPriceRange([0, maxPrice]);
                }}
                className="w-full bg-warm-beige-light text-warm-text-dark border border-warm-taupe-light/40 px-4 py-2 rounded-md hover:bg-warm-beige-medium transition-colors"
              >
                נקה סינונים
              </button>
            </div>
          </div>
        </div>

        {/* Products Grid */}
        <div>
          <div className="mb-4">
            <p className="text-warm-text-medium">
              נמצאו {filteredProducts.length} מוצרים
            </p>
          </div>
          {filteredProducts.length > 0 ? (
            <div className="grid gap-6 md:grid-cols-3 lg:grid-cols-4">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="bg-warm-card p-8 rounded-lg shadow-sm text-center border border-warm-taupe-light/20">
              <p className="text-warm-text-medium text-lg">
                לא נמצאו מוצרים התואמים לסינונים שלך
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

