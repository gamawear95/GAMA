import Link from 'next/link';
import Image from 'next/image';
import { products } from '@/data/products';
import { Product } from '@/types';

interface HomeProductCardProps {
  product: Product;
}

function HomeProductCard({ product }: HomeProductCardProps) {
  return (
    <Link href={`/product/${product.id}`}>
      <div className="bg-white rounded-xl shadow-sm overflow-hidden hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
        <div className="relative aspect-[3/4] w-full">
          <Image
            src={product.mainImage}
            alt={product.name}
            fill
            className="object-cover"
          />
        </div>
        <div className="p-5">
          <h3 className="text-lg font-bold text-[#222] mb-2">
            {product.name}
          </h3>
          <div className="flex items-center justify-between">
            <p className="text-lg font-medium text-[#333]">
              ₪{product.price}
            </p>
            <div className="text-gray-400" aria-label="רשימת משאלות">
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
}

export default function Home() {
  const newProducts = products.slice(0, 8);
  const bestSellers = products.slice(4, 12);

  return (
    <div className="min-h-screen bg-[#f4f3f1]">
      {/* Hero Video Section */}
      <section className="relative w-full h-[50vh] md:h-[70vh] overflow-hidden">
        <video
          src="/hero.mp4"
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="relative z-10 flex h-full items-center justify-center">
          <div className="rounded-xl bg-black/40 px-8 py-6 text-center text-white max-w-lg">
            <h1 className="text-4xl md:text-5xl font-bold mb-3">
              נעלי און־ליין
            </h1>
            <p className="text-lg md:text-xl mb-6">
              מבחר נעליים איכותיות לגברים ולנשים
            </p>
            <Link
              href="/shop"
              className="inline-block bg-white text-black px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
            >
              לקנייה עכשיו
            </Link>
          </div>
        </div>
      </section>

      {/* New Products Section */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Section Title */}
          <div className="text-center mb-12 md:mb-16">
            <h1 className="text-3xl md:text-4xl font-bold text-[#222] mb-3">
              New In
            </h1>
            <p className="text-sm md:text-base text-[#666]">
              New shoes we just added to the store
            </p>
          </div>

          {/* Product Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 md:gap-8">
            {newProducts.map((product) => (
              <HomeProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Best Sellers Section */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Section Title */}
          <div className="text-center mb-12 md:mb-16">
            <h1 className="text-3xl md:text-4xl font-bold text-[#222] mb-3">
              Best Sellers
            </h1>
            <p className="text-sm md:text-base text-[#666]">
              The most popular shoes in the store
            </p>
          </div>

          {/* Product Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 md:gap-8">
            {bestSellers.map((product) => (
              <HomeProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Instagram Posts Section */}
      <section className="w-full py-16 bg-[#d8bea8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Section Title */}
          <div className="text-center mb-12 md:mb-16">
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-2 tracking-wide">
              INSTAGRAM POSTS
            </h2>
            <p className="text-xs md:text-sm text-white/80">
              עקבו אחרינו באינסטגרם
            </p>
          </div>

          {/* Instagram Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-2 md:gap-3">
            {[
              'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&h=500&fit=crop',
              'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=500&h=500&fit=crop',
              'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=500&h=500&fit=crop',
              'https://images.unsplash.com/photo-1608256246200-53bd35f4f755?w=500&h=500&fit=crop',
              'https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=500&h=500&fit=crop',
              'https://images.unsplash.com/photo-1544966503-7cc75cbb37ae?w=500&h=500&fit=crop',
            ].map((imageUrl, index) => (
              <div
                key={index}
                className="relative aspect-square w-full overflow-hidden bg-gray-200"
              >
                <Image
                  src={imageUrl}
                  alt={`Instagram post ${index + 1}`}
                  fill
                  className="object-cover"
                />
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

