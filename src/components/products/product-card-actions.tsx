'use client';

import * as React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ShoppingCart } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { useCart } from '@/context/cart-context';
import type { Product } from '@/lib/types';
import { QuantitySelector } from './quantity-selector';

interface ProductCardActionsProps {
  product: Product;
  onToggleExpand: () => void;
}

export function ProductCardActions({ product, onToggleExpand }: ProductCardActionsProps) {
  const { toast } = useToast();
  const { addToCart } = useCart();
  const [isExpanded, setIsExpanded] = React.useState(false);
  const [quantity, setQuantity] = React.useState(1);
  const actionRef = React.useRef<HTMLDivElement>(null);

  const hasVariants = !!product.variants && product.variants.length > 0;

  const handleAddToCartClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (hasVariants) {
      onToggleExpand();
    } else {
      setIsExpanded(true);
    }
  };

  const handleFinalAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation();
    addToCart(product.id, quantity);
    toast({
      title: 'Added to cart!',
      description: `${quantity}x ${product.name} has been added.`,
    });
    setIsExpanded(false);
    setQuantity(1);
  };

  const handlePrimaryAction = (e: React.MouseEvent) => {
    e.stopPropagation();
    // "Buy Now" behavior - adds 1 item to cart
    addToCart(product.id, 1);
    toast({
      title: 'Added to cart!',
      description: `1x ${product.name} has been added.`,
    });
  };
  
  React.useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        !hasVariants &&
        actionRef.current &&
        !actionRef.current.contains(event.target as Node)
      ) {
        setIsExpanded(false);
        setQuantity(1);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [actionRef, hasVariants]);

  return (
    <div
      className="relative flex flex-col h-auto items-center gap-1.5 px-2 pb-2 mt-auto min-h-[56px]"
      ref={actionRef}
    >
      <AnimatePresence initial={false} mode="wait">
        {isExpanded && !hasVariants ? (
          <motion.div
            key="expanded-controls"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className="flex w-full flex-col items-center gap-2 pt-2"
          >
            <QuantitySelector
              quantity={quantity}
              onQuantityChange={setQuantity}
              maxStock={product.stock}
            />
            <Button
              onClick={handleFinalAddToCart}
              disabled={product.stock === 0 || quantity === 0}
              className="w-full flex-shrink-0 bg-accent text-accent-foreground font-black hover:bg-orange-500 h-8 text-xs"
            >
              Add
            </Button>
          </motion.div>
        ) : (
          <motion.div
            key="default-actions"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className="flex w-full items-center gap-1.5 pt-2"
          >
             {product.stock > 0 ? (
              <>
                <Button
                    onClick={handlePrimaryAction}
                    className="flex-auto rounded-lg bg-accent text-accent-foreground font-black h-8 text-xs hover:bg-orange-500"
                >
                    Buy Now
                </Button>
                <Button
                    size="icon"
                    variant="secondary"
                    onClick={handleAddToCartClick}
                    className="w-10 flex-shrink-0 rounded-lg bg-accent text-accent-foreground font-black h-8 hover:bg-orange-500"
                    aria-label={`Add ${product.name} to cart`}
                >
                    <ShoppingCart className="h-4 w-4" />
                </Button>
              </>
            ) : (
                 <Button
                    disabled
                    className="w-full rounded-lg h-8 text-xs font-bold"
                >
                    Out of Stock
                </Button>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
