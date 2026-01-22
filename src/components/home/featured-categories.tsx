'use client';

import * as React from 'react';
import Link from 'next/link';
import { Card, CardContent } from '@/components/ui/card';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import type { Category } from '@/lib/types';
import { slugify } from '@/lib/utils';
import { Sandwich, CupSoda, ShoppingBasket, Cookie, Sparkles, Pencil, Baby, Soup, SprayCan, Droplets, Utensils, UtensilsCrossed } from 'lucide-react';

const categoryIcons: { [key: string]: React.ElementType } = {
  'Snacks & Chips': Sandwich,
  'Beverages': CupSoda,
  'Canned Goods': ShoppingBasket,
  'Biscuits & Bread': Cookie,
  'Candies & Sweets': Sparkles,
  'School Supplies': Pencil,
  'Baby Products': Baby,
  'Instant Noodles': Soup,
  'Personal Care & Hygiene': SprayCan,
  'Household Supplies': Droplets,
  'Cooking Essentials': Utensils,
  'Rice': UtensilsCrossed,
  'Frozen Goods': ShoppingBasket,
  'default': ShoppingBasket,
};

interface FeaturedCategoriesProps {
  categories: Category[];
}

export function FeaturedCategories({ categories }: FeaturedCategoriesProps) {
  return (
    <section>
      <Carousel
        opts={{
          align: 'start',
          dragFree: true,
        }}
        className="w-full"
      >
        <CarouselContent className="-ml-2">
          {categories.slice(0, 10).map((category) => {
            const Icon = categoryIcons[category.name] || categoryIcons.default;
            return (
              <CarouselItem key={category.id} className="basis-1/4 sm:basis-1/5 md:basis-1/6 lg:basis-[12.5%] xl:basis-[10%] pl-4">
                <Link href={`/#${slugify(category.name)}`} className="group">
                  <div className="flex flex-col items-center gap-3 text-center">
                     <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                        <Icon className="h-10 w-10 text-primary" />
                     </div>
                    <p className="text-sm font-medium text-foreground group-hover:text-primary transition-colors">
                      {category.name}
                    </p>
                  </div>
                </Link>
              </CarouselItem>
            );
          })}
        </CarouselContent>
        <div className="hidden md:block">
            <CarouselPrevious className="absolute left-[-1rem] top-1/3 -translate-y-1/2" />
            <CarouselNext className="absolute right-[-1rem] top-1/3 -translate-y-1/2" />
        </div>
      </Carousel>
    </section>
  );
}
