'use client';

import { Star } from 'lucide-react';
import type { Product } from '@/lib/types';

interface ProductCardInfoProps {
  product: Product;
}

function ProductRating() {
    return (
        <div className="text-muted-foreground text-xs font-bold flex items-center gap-1">
            <div className="flex">
                {[...Array(4)].map((_, i) => (
                    <Star
                        key={i}
                        className="h-3 w-3 fill-amber-400 text-amber-400"
                    />
                ))}
                <Star className="h-3 w-3 fill-muted text-muted-foreground" />
            </div>
            <span className="text-[10px]">(29k)</span>
        </div>
    )
}

export function ProductCardInfo({ product }: ProductCardInfoProps) {
  return (
    <div className="px-2 pb-1 pt-4">
      <div className="font-black text-muted-foreground/80 text-xs uppercase">
        {product.category}
      </div>
      <div
        className="font-bold text-foreground/80 text-sm mb-1 truncate"
        title={product.name}
      >
        {product.name}
      </div>

      <div className="flex justify-between text-[10px] font-bold text-muted-foreground uppercase gap-4 mb-2">
        <div>
          <div className="text-muted-foreground">Stock</div>
          <div className="text-foreground/80 mt-1">
            {product.stock > 0 ? `${product.stock} left` : 'None'}
          </div>
        </div>
        <div>
          <div className="text-muted-foreground">Sizes</div>
          <div className="text-foreground/80 mt-1">One Size</div>
        </div>
      </div>

      <ProductRating />
    </div>
  );
}
