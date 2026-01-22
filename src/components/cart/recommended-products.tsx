'use client';

import * as React from 'react';
import type { Product } from '@/lib/types';
import { ProductCard } from '@/components/products/product-card';

interface RecommendedProductsProps {
  products: Product[];
  currentCartIds: string[];
  count?: number;
}

export function RecommendedProducts({ products, currentCartIds, count = 4 }: RecommendedProductsProps) {
  const [expandedProductId, setExpandedProductId] = React.useState<string | null>(null);

  const recommended = React.useMemo(() => {
    // Simple recommendation: show products from categories present in the cart,
    // or just show some popular items if the cart is empty.
    const cartCategories = new Set(
      products.filter(p => currentCartIds.includes(p.id)).map(p => p.category)
    );

    let filteredProducts: Product[];
    if (cartCategories.size > 0) {
      filteredProducts = products.filter(
        p => !currentCartIds.includes(p.id) && cartCategories.has(p.category)
      );
    } else {
      // Fallback to show any products not in cart
      filteredProducts = products.filter(p => !currentCartIds.includes(p.id));
    }

    // Shuffle and take `count`
    return filteredProducts.sort(() => 0.5 - Math.random()).slice(0, count);
  }, [products, currentCartIds, count]);

  const handleToggleExpand = (productId: string) => {
    setExpandedProductId(prevId => (prevId === productId ? null : productId));
  };

  if (recommended.length === 0) return null;

  return (
    <section>
      <h2 className="text-2xl font-bold mb-6 text-center">You May Also Like</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 justify-center items-start gap-8">
        {recommended.map(product => (
          <ProductCard
            key={product.id}
            product={product}
            isExpanded={expandedProductId === product.id}
            onToggleExpand={() => handleToggleExpand(product.id)}
          />
        ))}
      </div>
    </section>
  );
}
