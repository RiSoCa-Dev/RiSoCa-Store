'use client';

import Image from 'next/image';
import { Heart } from 'lucide-react';
import { formatPrice } from '@/lib/utils';
import type { Product } from '@/lib/types';
import type { ImagePlaceholder } from '@/lib/placeholder-images';

interface ProductCardImageProps {
  product: Product;
  placeholderImage: ImagePlaceholder | undefined;
}

export function ProductCardImage({
  product,
  placeholderImage,
}: ProductCardImageProps) {
  return (
    <div className="relative w-full aspect-[4/3] rounded-lg rounded-tr-[5rem] mb-4 z-10">
      {placeholderImage ? (
        <Image
          src={placeholderImage.imageUrl}
          alt={product.name}
          fill
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
          className="object-cover rounded-lg rounded-tr-[5rem]"
          data-ai-hint={placeholderImage.imageHint}
        />
      ) : (
        <div className="w-full h-full bg-muted rounded-lg rounded-tr-[5rem]"></div>
      )}

      <div className="absolute right-2 -bottom-4 bg-card text-accent font-black text-xs px-2.5 py-1.5 rounded-full shadow-md">
        {formatPrice(product.price)}
      </div>
    </div>
  );
}
