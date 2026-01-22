'use client';

import Link from 'next/link';
import { ShoppingCart } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useCart } from '@/context/cart-context';

export function CartIcon() {
  const { getCartQuantity } = useCart();
  const quantity = getCartQuantity();

  return (
    <Button asChild variant="ghost" size="icon" aria-label="Shopping Cart">
      <Link href="/cart">
        <div className="relative">
          <ShoppingCart className="h-5 w-5" />
          {quantity > 0 && (
            <span className="absolute -top-2 -right-2 flex h-5 w-5 items-center justify-center rounded-full bg-red-600 text-xs font-bold text-white">
              {quantity}
            </span>
          )}
        </div>
      </Link>
    </Button>
  );
}
