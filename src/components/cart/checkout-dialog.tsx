'use client';

import * as React from 'react';
import Image from 'next/image';
import QRCode from "react-qr-code";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogClose } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { ScrollArea } from '@/components/ui/scroll-area';
import { useCart } from '@/context/cart-context';
import { useOrders } from '@/context/order-context';
import type { Product, CartItem } from '@/lib/types';
import { formatPrice } from '@/lib/utils';
import { getPlaceholderImage } from '@/lib/placeholder-images';

type CartItemWithProduct = CartItem & { product: Product };

interface CheckoutDialogProps {
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
  items: CartItemWithProduct[];
  totalAmount: number;
}

export function CheckoutDialog({ isOpen, onOpenChange, items, totalAmount }: CheckoutDialogProps) {
  const { clearCart } = useCart();
  const { addOrder } = useOrders();
  const [orderId, setOrderId] = React.useState<string | null>(null);

  const handleGenerateQrCode = () => {
    const newOrderId = `order_${Date.now()}`;
    const orderItems = items.map(item => ({
        productId: item.productId,
        quantity: item.quantity,
        price: item.product.price,
        variant: item.variant,
    }));
    
    addOrder({
        id: newOrderId,
        items: orderItems,
        total: totalAmount,
        status: 'pending',
        createdAt: Date.now(),
        qrCodeValue: `${window.location.origin}/order/${newOrderId}`,
    });

    setOrderId(newOrderId);
  };
  
  const handleClose = () => {
    if (orderId) { // An order was created
      clearCart();
    }
    setOrderId(null);
    onOpenChange(false);
  }

  const qrCodeValue = orderId ? `${window.location.origin}/order/${orderId}` : '';

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-[480px]">
        <DialogHeader>
          <DialogTitle>{orderId ? 'Order Placed' : 'Confirm Your Order'}</DialogTitle>
        </DialogHeader>
        
        {orderId ? (
          <div className="flex flex-col items-center justify-center p-8 gap-6">
            <div className="bg-white p-4 rounded-lg">
                <QRCode value={qrCodeValue} size={256} />
            </div>
            <p className="text-sm text-muted-foreground text-center">
              Your order is ready. Please present this QR code at the store to process your items.
              <br />
              Payment can be made with <span className="font-bold">Cash or GCash</span>.
            </p>
          </div>
        ) : (
          <>
            <ScrollArea className="max-h-[50vh] pr-4">
              <div className="space-y-4 my-4">
                {items.map(item => {
                  const placeholderImage = getPlaceholderImage(item.product.imageId);
                  return (
                    <div key={`${item.productId}-${item.variant}`} className="flex items-center gap-4">
                      <div className="relative w-16 h-16 rounded-md overflow-hidden">
                          {placeholderImage ? (
                                <Image
                                    src={placeholderImage.imageUrl}
                                    alt={item.product.name}
                                    fill
                                    sizes="64px"
                                    className="object-cover"
                                />
                           ) : <div className="w-full h-full bg-muted" />}
                      </div>
                      <div className="flex-1">
                        <p className="font-semibold text-sm">{item.product.name}</p>
                         {item.variant && <p className="text-xs text-muted-foreground">Variant: {item.variant}</p>}
                        <p className="text-xs text-muted-foreground">
                          {item.quantity} x {formatPrice(item.product.price)}
                        </p>
                      </div>
                      <p className="font-semibold text-sm">{formatPrice(item.product.price * item.quantity)}</p>
                    </div>
                  );
                })}
              </div>
            </ScrollArea>
            <Separator />
            <div className="flex justify-between font-bold text-lg mt-2">
              <span>Total</span>
              <span>{formatPrice(totalAmount)}</span>
            </div>
          </>
        )}

        <DialogFooter>
            {orderId ? (
                 <Button onClick={handleClose} className="w-full">Done</Button>
            ) : (
                <>
                    <Button variant="outline" onClick={() => onOpenChange(false)}>Cancel</Button>
                    <Button onClick={handleGenerateQrCode} className="bg-accent text-accent-foreground hover:bg-orange-500">
                        Place Order
                    </Button>
                </>
            )}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
