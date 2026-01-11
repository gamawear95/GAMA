import Link from 'next/link';
import Image from 'next/image';
import { Product } from '@/types';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <Link href={`/product/${product.id}`}>
      <div className="bg-warm-card rounded-lg shadow-sm overflow-hidden hover:shadow-md transition-shadow duration-300 border border-warm-taupe-light/20">
        <div className="relative h-64 w-full">
          <Image
            src={product.mainImage}
            alt={product.name}
            fill
            className="object-cover"
          />
        </div>
        <div className="p-4">
          <h3 className="text-lg font-semibold text-warm-text-dark mb-2">
            {product.name}
          </h3>
          <p className="text-sm text-warm-text-medium mb-2">{product.brand}</p>
          <p className="text-xl font-bold text-warm-text-dark">
            ₪{product.price}
          </p>
        </div>
      </div>
    </Link>
  );
}

