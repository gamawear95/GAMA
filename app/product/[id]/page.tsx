'use client';

import { useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Image from 'next/image';
import { products } from '@/data/products';
import { useCart } from '@/context/CartContext';

export default function ProductPage() {
  const params = useParams();
  const router = useRouter();
  const { addToCart } = useCart();
  const [selectedSize, setSelectedSize] = useState<number | null>(null);
  const [selectedImage, setSelectedImage] = useState(0);
  const [sizeError, setSizeError] = useState(false);

  const product = products.find((p) => p.id === params.id);

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-800 mb-4">
            מוצר לא נמצא
          </h1>
          <button
            onClick={() => router.push('/shop')}
            className="bg-warm-beige-light text-warm-text-dark border border-warm-taupe-light/40 px-6 py-2 rounded-lg hover:bg-warm-beige-medium transition-colors"
          >
            חזור לחנות
          </button>
        </div>
      </div>
    );
  }

  const handleAddToCart = () => {
    if (!selectedSize) {
      setSizeError(true);
      return;
    }
    setSizeError(false);
    addToCart(product, selectedSize);
    alert('המוצר נוסף לעגלה!');
  };

  return (
    <div className="min-h-screen bg-warm-bg py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <button
          onClick={() => router.back()}
          className="mb-6 text-warm-text-medium hover:text-warm-text-dark flex items-center transition-colors"
        >
          <svg
            className="w-5 h-5 ml-2"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M15 19l-7-7 7-7"
            />
          </svg>
          חזור
        </button>

        <div className="bg-warm-card rounded-lg shadow-sm overflow-hidden border border-warm-taupe-light/20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 p-8">
            {/* Images */}
            <div>
              <div className="relative h-96 w-full mb-4">
                <Image
                  src={product.images[selectedImage] || product.mainImage}
                  alt={product.name}
                  fill
                  className="object-cover rounded-lg"
                />
              </div>
              {product.images.length > 1 && (
                <div className="grid grid-cols-4 gap-2">
                  {product.images.map((image, index) => (
                    <button
                      key={index}
                      onClick={() => setSelectedImage(index)}
                      className={`relative h-20 w-full rounded-lg overflow-hidden border-2 transition-colors ${
                        selectedImage === index
                          ? 'border-warm-taupe-medium'
                          : 'border-transparent hover:border-warm-taupe-light/40'
                      }`}
                    >
                      <Image
                        src={image}
                        alt={`${product.name} ${index + 1}`}
                        fill
                        className="object-cover"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Product Info */}
            <div>
              <h1 className="text-3xl font-bold text-warm-text-dark mb-2">
                {product.name}
              </h1>
              <p className="text-xl text-warm-text-medium mb-4">{product.brand}</p>
              <p className="text-3xl font-bold text-warm-text-dark mb-6">
                ₪{product.price}
              </p>

              <div className="mb-6">
                <h3 className="text-lg font-semibold text-warm-text-dark mb-3">
                  תיאור המוצר
                </h3>
                <p className="text-warm-text-medium">
                  נעליים איכותיות ונוחות מ-{product.brand}. מתאימות ל-
                  {product.category}. נעליים מעוצבות בקפידה עם חומרים איכותיים
                  המבטיחים נוחות מקסימלית.
                </p>
              </div>

              <div className="mb-6">
                <h3 className="text-lg font-semibold text-warm-text-dark mb-3">
                  בחר מידה
                </h3>
                <div className="flex flex-wrap gap-2">
                  {product.sizes.map((size) => (
                    <button
                      key={size}
                      type="button"
                      onClick={() => {
                        setSelectedSize(size);
                        setSizeError(false);
                      }}
                      className={`px-4 py-2 rounded-lg font-medium transition-colors cursor-pointer ${
                        selectedSize === size
                          ? 'border-2 border-red-500 ring-2 ring-red-500 bg-white text-gray-900'
                          : 'border border-gray-300 bg-white text-gray-800 hover:border-gray-500'
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
                {sizeError && !selectedSize && (
                  <p className="text-sm text-warm-taupe-dark mt-2">
                    אנא בחר מידה לפני הוספה לעגלה
                  </p>
                )}
              </div>

              <div className="mb-6">
                <p
                  className={`font-semibold ${
                    product.inStock ? 'text-warm-text-medium' : 'text-warm-taupe-light'
                  }`}
                >
                  {product.inStock ? 'במלאי' : 'אזל מהמלאי'}
                </p>
              </div>

              <button
                onClick={handleAddToCart}
                disabled={!product.inStock || !selectedSize}
                className="w-full bg-warm-beige-light text-warm-text-dark border border-warm-taupe-light/40 px-6 py-3 rounded-lg font-semibold text-lg hover:bg-warm-beige-medium disabled:bg-warm-beige-light disabled:text-warm-taupe-light disabled:cursor-not-allowed transition-colors"
              >
                הוסף לעגלה
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

