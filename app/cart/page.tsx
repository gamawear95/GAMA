'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useCart } from '@/context/CartContext';

export default function CartPage() {
  const {
    cart,
    removeFromCart,
    updateQuantity,
    getTotalPrice,
    clearCart,
  } = useCart();

  if (cart.length === 0) {
    return (
      <div className="min-h-screen bg-warm-bg py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-3xl font-bold text-warm-text-dark mb-4">סל הקניות שלך ריק</h1>
          <p className="text-warm-text-medium mb-8">
            הוסף מוצרים לעגלה כדי להתחיל לקנות
          </p>
          <Link
            href="/shop"
            className="inline-block bg-warm-beige-light text-warm-text-dark border border-warm-taupe-light/40 px-6 py-3 rounded-lg font-semibold hover:bg-warm-beige-medium transition-colors"
          >
            המשך לקניות
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-warm-bg py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold text-warm-text-dark mb-8">סל קניות</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            {cart.map((item) => (
              <div
                key={`${item.product.id}-${item.size}`}
                className="bg-warm-card rounded-lg shadow-sm p-6 flex flex-col sm:flex-row gap-4 border border-warm-taupe-light/20"
              >
                <div className="relative w-full sm:w-32 h-32 flex-shrink-0">
                  <Image
                    src={item.product.mainImage}
                    alt={item.product.name}
                    fill
                    className="object-cover rounded-lg"
                  />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-semibold text-warm-text-dark mb-2">
                    {item.product.name}
                  </h3>
                  <p className="text-warm-text-medium mb-2">{item.product.brand}</p>
                  <p className="text-warm-text-medium mb-2">מידה: {item.size}</p>
                  <p className="text-lg font-bold text-warm-text-dark mb-4">
                    ₪{item.product.price}
                  </p>
                  <div className="flex items-center gap-4">
                    <label className="text-sm font-medium text-warm-text-medium">
                      כמות:
                    </label>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() =>
                          updateQuantity(
                            item.product.id,
                            item.size,
                            item.quantity - 1
                          )
                        }
                        className="w-8 h-8 bg-warm-beige-light rounded-full flex items-center justify-center hover:bg-warm-beige-medium transition-colors"
                      >
                        -
                      </button>
                      <span className="w-8 text-center font-medium text-warm-text-dark">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() =>
                          updateQuantity(
                            item.product.id,
                            item.size,
                            item.quantity + 1
                          )
                        }
                        className="w-8 h-8 bg-warm-beige-light rounded-full flex items-center justify-center hover:bg-warm-beige-medium transition-colors"
                      >
                        +
                      </button>
                    </div>
                  </div>
                </div>
                <div className="flex flex-col items-end justify-between">
                  <p className="text-xl font-bold text-warm-text-dark">
                    ₪{item.product.price * item.quantity}
                  </p>
                  <button
                    onClick={() =>
                      removeFromCart(item.product.id, item.size)
                    }
                    className="text-warm-text-medium hover:text-warm-text-dark text-sm font-medium transition-colors"
                  >
                    הסר
                  </button>
                </div>
              </div>
            ))}
            <button
              onClick={clearCart}
              className="text-warm-text-medium hover:text-warm-text-dark font-medium transition-colors"
            >
              נקה את הסל
            </button>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-warm-card rounded-lg shadow-sm p-6 sticky top-24 border border-warm-taupe-light/20">
              <h2 className="text-2xl font-bold text-warm-text-dark mb-6">
                סיכום הזמנה
              </h2>
              <div className="space-y-4 mb-6">
                <div className="flex justify-between text-warm-text-medium">
                  <span>מספר פריטים:</span>
                  <span>{cart.reduce((sum, item) => sum + item.quantity, 0)}</span>
                </div>
                <div className="flex justify-between text-warm-text-medium">
                  <span>משלוח:</span>
                  <span>₪0</span>
                </div>
                <div className="border-t border-warm-taupe-light/30 pt-4">
                  <div className="flex justify-between text-xl font-bold text-warm-text-dark">
                    <span>סה"כ:</span>
                    <span>₪{getTotalPrice()}</span>
                  </div>
                </div>
              </div>
              <button className="w-full bg-warm-beige-light text-warm-text-dark border border-warm-taupe-light/40 px-6 py-3 rounded-lg font-semibold text-lg hover:bg-warm-beige-medium transition-colors mb-4">
                המשך לתשלום
              </button>
              <Link
                href="/shop"
                className="block text-center text-warm-text-medium hover:text-warm-text-dark font-medium transition-colors"
              >
                המשך לקניות
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

