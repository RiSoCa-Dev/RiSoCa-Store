'use client';

import Image from 'next/image';
import { X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { QuantitySelector } from '@/components/products/quantity-selector';
import { getPlaceholderImage } from '@/lib/placeholder-images';
import { formatPrice } from '@/lib/utils';
import type { Product, CartItem } from '@/lib/types';

interface CartItemCardProps {
  item: CartItem & { product: Product };
  isSelected: boolean;
  onSelectItem: (itemKey: string, isSelected: boolean) => void;
  onRemove: () => void;
  onUpdateQuantity: (quantity: number) => void;
}

export function CartItemCard({
  item,
  isSelected,
  onSelectItem,
  onRemove,
  onUpdateQuantity,
}: CartItemCardProps) {
  const { product, quantity, variant } = item;
  const placeholderImage = getPlaceholderImage(product.imageId);
  const itemKey = `${product.id}-${variant || ''}`;

  const currentVariant = variant ? product.variants?.find(v => v.name === variant) : null;
  const stock = currentVariant ? currentVariant.stock : product.stock;
  const isOutOfStock = stock === 0;
  
  const subtotal = product.price * quantity;

  return (
    <div className="flex items-center p-4 gap-4">
      <Checkbox
        id={itemKey}
        checked={isSelected && !isOutOfStock}
        disabled={isOutOfStock}
        onCheckedChange={(checked) => onSelectItem(itemKey, !!checked)}
      />
      <div className="relative w-20 h-20 md:w-24 md:h-24 rounded-md overflow-hidden">
        {placeholderImage ? (
          <Image
            src={placeholderImage.imageUrl}
            alt={product.name}
            fill
            sizes="100px"
            className="object-cover"
          />
        ) : <div className="w-full h-full bg-muted" />}
      </div>
      <div className="flex-1 flex flex-col md:flex-row md:items-center justify-between gap-2">
        <div className="flex-1">
          <p className="font-semibold text-sm md:text-base">{product.name}</p>
          {variant && (
            <p className="text-xs md:text-sm text-muted-foreground">Variant: {variant}</p>
          )}
          {isOutOfStock && <p className="text-xs text-red-500 font-medium">Out of Stock</p>}
          {stock > 0 && stock <= 10 && <p className="text-xs text-orange-500 font-medium">Only {stock} left</p>}
        </div>
        <div className="flex items-center gap-4 md:gap-8">
            <div className="hidden md:block w-24 text-center">
                <p className="text-sm text-muted-foreground">Unit Price</p>
                <p className="text-sm font-medium">{formatPrice(product.price)}</p>
            </div>
            <div className="w-32">
                <QuantitySelector
                    quantity={quantity}
                    onQuantityChange={onUpdateQuantity}
                    maxStock={stock}
                />
            </div>
            <div className="hidden md:block w-24 text-right">
                 <p className="text-sm text-muted-foreground">Subtotal</p>
                <p className="font-semibold text-primary">{formatPrice(subtotal)}</p>
            </div>
        </div>
      </div>
      <Button variant="ghost" size="icon" className="w-8 h-8" onClick={onRemove}>
        <X className="h-4 w-4" />
        <span className="sr-only">Remove item</span>
      </Button>
    </div>
  );
}
