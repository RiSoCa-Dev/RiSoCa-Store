'use client';

import * as React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Heart, ChevronDown, ShoppingCart } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { getPlaceholderImage } from '@/lib/placeholder-images';
import type { Product, ProductVariant } from '@/lib/types';
import { cn } from '@/lib/utils';
import { ProductCardImage } from './product-card-image';
import { ProductCardInfo } from './product-card-info';
import { ProductCardActions } from './product-card-actions';
import { QuantitySelector } from './quantity-selector';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Button } from '../ui/button';
import { useCart } from '@/context/cart-context';
import { useIsMobile } from '@/hooks/use-mobile';
import { useFavorites } from '@/context/favorites-context';

interface ProductCardProps {
  product: Product;
  className?: string;
  isExpanded: boolean;
  onToggleExpand: () => void;
}

export const ProductCard = React.memo(function ProductCard({
  product,
  className,
  isExpanded,
  onToggleExpand,
}: ProductCardProps) {
  const { toast } = useToast();
  const { addToCart } = useCart();
  const { favoriteIds, toggleFavorite } = useFavorites();
  const placeholderImage = getPlaceholderImage(product.imageId);
  const [quantity, setQuantity] = React.useState(1);
  const [selectedVariant, setSelectedVariant] = React.useState<
    ProductVariant | undefined
  >(undefined);
  const isMobile = useIsMobile();
  
  const isFavorited = favoriteIds.includes(product.id);

  const handleFavoriteClick = (e: React.MouseEvent) => {
    e.stopPropagation(); // Prevents the card expand toggle
    toggleFavorite(product.id);
    toast({
      title: !isFavorited
        ? 'Added to favorites!'
        : 'Removed from favorites!',
      description: `${product.name} has been updated.`,
    });
  };

  const handleVariantChange = (variantName: string) => {
    const variant = product.variants?.find(v => v.name === variantName);
    setSelectedVariant(variant);
    setQuantity(1); // Reset quantity when variant changes
  };

  const handleAddToCart = () => {
    if (!product.variants) return;

    if (!selectedVariant) {
      toast({
        variant: 'destructive',
        title: 'Please select a variant.',
      });
      return;
    }

    addToCart(product.id, quantity, selectedVariant.name);
    toast({
      title: 'Added to cart!',
      description: `${quantity}x ${product.name} (${selectedVariant.name}) has been added.`,
    });
    onToggleExpand(); // Collapse card
    setQuantity(1);
    setSelectedVariant(undefined);
  };
  
  const maxStock = selectedVariant ? selectedVariant.stock : product.stock;

  return (
    <div
      data-product-card-container
      className={cn(
        'group relative w-full bg-card rounded-xl p-1.5 shadow-md transition-all duration-300 ease-in-out hover:shadow-xl',
        product.stock === 0 && !product.variants && 'opacity-60',
        className
      )}
    >
      <div
        className={cn(
          'overflow-hidden rounded-xl transition-all duration-300 flex flex-col',
        )}
      >
        <ProductCardImage
          product={product}
          placeholderImage={placeholderImage}
        />

        <div className="flex-grow flex flex-col justify-between pt-4">
          <ProductCardInfo product={product} />

          <ProductCardActions
            product={product}
            onToggleExpand={onToggleExpand}
          />
        </div>
        
        <AnimatePresence>
          {isExpanded && product.variants && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3, ease: 'easeInOut' }}
              className="overflow-hidden"
            >
              <div className="px-3 pt-2 pb-4 flex flex-col items-center justify-between gap-4">
                <Select onValueChange={handleVariantChange}>
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="Choose a variant" />
                  </SelectTrigger>
                  <SelectContent>
                    {product.variants.map(variant => (
                      <SelectItem
                        key={variant.name}
                        value={variant.name}
                        disabled={variant.stock === 0}
                      >
                        {variant.name} {variant.stock === 0 && '(Out of stock)'}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>

                <QuantitySelector
                  quantity={quantity}
                  onQuantityChange={setQuantity}
                  maxStock={maxStock}
                />
                <Button
                  onClick={handleAddToCart}
                  disabled={
                    !selectedVariant ||
                    quantity === 0 ||
                    (selectedVariant && selectedVariant.stock === 0)
                  }
                  className="w-full bg-accent text-accent-foreground font-black hover:bg-orange-500"
                >
                  Add
                </Button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

       <div className="absolute top-2 right-1 z-20">
          <Heart
            onClick={handleFavoriteClick}
            className={cn(
              'w-6 h-7 cursor-pointer fill-muted-foreground/50 stroke-none transition-all duration-300 group-hover:fill-muted-foreground/70',
              isFavorited && 'fill-red-500 animate-bouncing'
            )}
            style={{ strokeWidth: 0 }}
          />
      </div>

    </div>
  );
});
