'use client';

import * as React from 'react';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { formatPrice } from '@/lib/utils';
import type { Product, CartItem } from '@/lib/types';
import { useIsMobile } from '@/hooks/use-mobile';
import { CheckoutDialog } from './checkout-dialog';
import { CouponCodeInput } from './coupon-code-input';

type CartItemWithProduct = CartItem & { product: Product };

interface CartSummaryProps {
  items: CartItemWithProduct[];
}

export function CartSummary({ items }: CartSummaryProps) {
  const isMobile = useIsMobile();
  const [isCheckoutOpen, setCheckoutOpen] = React.useState(false);

  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
  const totalAmount = items.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );

  const isCheckoutDisabled = items.length === 0;

  const handleCheckout = () => {
    if (!isCheckoutDisabled) {
      setCheckoutOpen(true);
    }
  };

  const content = (
    <>
      <div className="flex justify-between items-center text-lg font-semibold">
        <span>Total ({totalItems} items)</span>
        <span>{formatPrice(totalAmount)}</span>
      </div>
      <Button
        disabled={isCheckoutDisabled}
        onClick={handleCheckout}
        className="w-full h-12 text-base font-bold bg-accent text-accent-foreground hover:bg-orange-500 mt-4"
      >
        Checkout
      </Button>
    </>
  );

  if (isMobile) {
    return (
      <>
        <div className="fixed bottom-0 left-0 right-0 bg-background border-t p-4 shadow-[0_-2px_10px_rgba(0,0,0,0.1)] z-50">
          <CouponCodeInput />
          <div className="mt-4">
            {content}
          </div>
        </div>
        <CheckoutDialog 
          isOpen={isCheckoutOpen}
          onOpenChange={setCheckoutOpen}
          items={items}
          totalAmount={totalAmount}
        />
      </>
    );
  }

  return (
    <>
      <Card className="shadow-md">
        <CardHeader>
          <CardTitle>Order Summary</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex justify-between">
            <span>Subtotal ({totalItems} items)</span>
            <span>{formatPrice(totalAmount)}</span>
          </div>
          <Separator />
          <div className="flex justify-between font-bold text-lg">
            <span>Total</span>
            <span>{formatPrice(totalAmount)}</span>
          </div>
        </CardContent>
        <CardFooter>
          <Button
            disabled={isCheckoutDisabled}
            onClick={handleCheckout}
            className="w-full h-12 text-base font-bold bg-accent text-accent-foreground hover:bg-orange-500"
          >
            Checkout
          </Button>
        </CardFooter>
      </Card>
      <CheckoutDialog 
        isOpen={isCheckoutOpen}
        onOpenChange={setCheckoutOpen}
        items={items}
        totalAmount={totalAmount}
      />
    </>
  );
}
