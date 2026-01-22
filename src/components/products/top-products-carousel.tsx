'use client';

import * as React from 'react';
import Image from 'next/image';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import { getPlaceholderImage } from '@/lib/placeholder-images';
import type { Product } from '@/lib/types';

interface TopProductsCarouselProps {
  products: Product[];
}

export function TopProductsCarousel({ products }: TopProductsCarouselProps) {
  if (products.length === 0) {
    return null;
  }

  return (
    <div className="w-full h-full relative">
      <Carousel
        opts={{
          align: 'start',
          loop: true,
        }}
        className="w-full h-full"
      >
        <CarouselContent className="h-full">
          {products.map((product) => {
            const placeholderImage = getPlaceholderImage(product.imageId);
            return (
              <CarouselItem key={product.id}>
                <div className="relative aspect-[21/9] w-full h-full">
                  {placeholderImage && (
                    <Image
                      src={placeholderImage.imageUrl}
                      alt={product.name}
                      fill
                      className="object-cover rounded-lg"
                      data-ai-hint={placeholderImage.imageHint}
                    />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent rounded-lg" />
                  <div className="absolute bottom-4 left-4 md:bottom-8 md:left-8">
                    <h3 className="text-xl font-bold text-white md:text-3xl">{product.name}</h3>
                    <p className="text-sm text-white/80 md:text-base">{product.category}</p>
                  </div>
                </div>
              </CarouselItem>
            );
          })}
        </CarouselContent>
        <CarouselPrevious className="absolute left-4 top-1/2 -translate-y-1/2 h-10 w-10 text-white bg-black/30 hover:bg-black/50 border-none disabled:opacity-20" />
        <CarouselNext className="absolute right-4 top-1/2 -translate-y-1/2 h-10 w-10 text-white bg-black/30 hover:bg-black/50 border-none disabled:opacity-20" />
      </Carousel>
    </div>
  );
}
