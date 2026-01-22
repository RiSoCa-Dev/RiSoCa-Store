'use client';

import * as React from 'react';
import { useOrders } from '@/context/order-context';
import { Card } from '@/components/ui/card';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Badge } from '@/components/ui/badge';
import { formatPrice } from '@/lib/utils';
import { getProducts } from '@/lib/mock-data';
import type { Product, Order } from '@/lib/types';
import Image from 'next/image';
import { getPlaceholderImage } from '@/lib/placeholder-images';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { CancelOrderDialog } from '@/components/profile/cancel-order-dialog';
import { useCart } from '@/context/cart-context';
import { useToast } from '@/hooks/use-toast';
import { useRouter } from 'next/navigation';
import { ViewQrCodeDialog } from '@/components/profile/view-qr-code-dialog';
import { QrCode, RotateCw, XCircle, ShoppingBag } from 'lucide-react';
import { useIsMobile } from '@/hooks/use-mobile';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { format } from 'date-fns';

export default function ProfilePage() {
  const { orders, updateOrderStatus } = useOrders();
  const { addToCart, clearCart } = useCart();
  const { toast } = useToast();
  const router = useRouter();
  const [products, setProducts] = React.useState<Product[]>([]);
  const [loading, setLoading] = React.useState(true);
  const [orderToCancel, setOrderToCancel] = React.useState<Order | null>(null);
  const [orderToShowQr, setOrderToShowQr] = React.useState<Order | null>(null);
  const isMobile = useIsMobile();

  React.useEffect(() => {
    async function fetchProducts() {
      const allProducts = await getProducts();
      setProducts(allProducts);
      setLoading(false);
    }
    fetchProducts();
  }, []);

  const getProductById = (id: string) => products.find(p => p.id === id);

  const getBadgeVariant = (status: string) => {
    switch(status) {
      case 'pending': return 'destructive';
      case 'paid': return 'default';
      case 'cancelled': return 'secondary';
      default: return 'outline';
    }
  }

  const handleConfirmCancel = () => {
    if (orderToCancel) {
      updateOrderStatus(orderToCancel.id, 'cancelled');
      setOrderToCancel(null);
    }
  };

  const handleReorder = (e: React.MouseEvent, order: Order) => {
    e.stopPropagation();
    clearCart();
    order.items.forEach(item => {
      addToCart(item.productId, item.quantity, item.variant);
    });
    toast({
      title: 'Items Added to Cart',
      description: 'The items from your previous order have been added to your cart.',
    });
    router.push('/cart');
  };

  const handleCancelClick = (e: React.MouseEvent, order: Order) => {
    e.stopPropagation();
    setOrderToCancel(order);
  }

  const handleQrClick = (e: React.MouseEvent, order: Order) => {
    e.stopPropagation();
    setOrderToShowQr(order);
  }

  if (loading) {
      return <div className="container mx-auto px-4 py-8 text-center">Loading orders...</div>;
  }

  const ActionButtons = ({ order }: { order: Order }) => {
    const canReorder = order.status === 'paid' || order.status === 'cancelled';
    const canCancel = order.status === 'pending';
    const canViewQr = order.status === 'pending' && order.qrCodeValue;
    
    if (isMobile) {
      return (
        <TooltipProvider>
          <div className="flex items-center gap-1">
            {canViewQr && (
               <Tooltip>
                <TooltipTrigger asChild>
                  <Button variant="ghost" size="icon" onClick={(e) => handleQrClick(e, order)}>
                    <QrCode className="h-5 w-5" />
                  </Button>
                </TooltipTrigger>
                <TooltipContent>View QR</TooltipContent>
              </Tooltip>
            )}
            {canReorder && (
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button variant="ghost" size="icon" onClick={(e) => handleReorder(e, order)}>
                    <RotateCw className="h-5 w-5" />
                  </Button>
                </TooltipTrigger>
                <TooltipContent>Re-order</TooltipContent>
              </Tooltip>
            )}
            {canCancel && (
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button variant="ghost" size="icon" className="text-destructive" onClick={(e) => handleCancelClick(e, order)}>
                    <XCircle className="h-5 w-5" />
                  </Button>
                </TooltipTrigger>
                <TooltipContent>Cancel Order</TooltipContent>
              </Tooltip>
            )}
          </div>
        </TooltipProvider>
      );
    }

    return (
      <div className="flex items-center gap-2">
        {canViewQr && (
          <Button
            variant="outline"
            size="sm"
            onClick={(e) => handleQrClick(e, order)}
          >
            <QrCode className="mr-2 h-4 w-4" />
            View QR
          </Button>
        )}
        {canReorder && (
          <Button
            variant="outline"
            size="sm"
            onClick={(e) => handleReorder(e, order)}
          >
            <RotateCw className="mr-2 h-4 w-4" />
            Re-order
          </Button>
        )}
        {canCancel && (
          <Button
            variant="destructive"
            size="sm"
            onClick={(e) => handleCancelClick(e, order)}
          >
            <XCircle className="mr-2 h-4 w-4" />
            Cancel
          </Button>
        )}
      </div>
    );
  };


  return (
    <>
      <div className="container mx-auto max-w-4xl px-4 py-8">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold">My Orders</h1>
           <Button asChild>
            <Link href="/">
              <ShoppingBag className="mr-2 h-4 w-4" />
              Shop More
            </Link>
          </Button>
        </div>

        {orders.length === 0 ? (
            <div className="text-center py-16 border rounded-lg">
              <h2 className="text-xl font-semibold">You have no orders yet.</h2>
              <p className="text-muted-foreground mt-2 mb-6">Your past and current orders will appear here.</p>
              <Button asChild>
                  <Link href="/">Start Shopping</Link>
              </Button>
            </div>
        ) : (
          <Accordion type="single" collapsible className="w-full space-y-4">
            {orders.map(order => (
              <Card key={order.id} className="overflow-hidden">
                <AccordionItem value={order.id} className="border-b-0">
                  <div className="flex flex-col w-full">
                    <div className="p-4 w-full">
                      <div className="grid grid-cols-2 md:grid-cols-[1fr_1fr_1fr_auto] items-center gap-4 text-left">
                        <div className="md:col-span-1">
                            <p className="font-mono text-sm text-primary">#{order.id.split('_')[1]}</p>
                            <p className="text-xs text-muted-foreground">{format(new Date(order.createdAt), 'MMMM d, yyyy')}</p>
                        </div>
                        <div className="flex items-center justify-start md:justify-center">
                          <Badge variant={getBadgeVariant(order.status)} className="capitalize">
                              {order.status}
                          </Badge>
                        </div>
                        <p className="font-bold text-lg text-left md:text-center">{formatPrice(order.total)}</p>
                        <div className="col-span-2 md:col-span-1 flex justify-end">
                            <ActionButtons order={order} />
                        </div>
                      </div>
                    </div>
                    <AccordionTrigger className="w-full flex justify-center p-2 hover:bg-muted/50 data-[state=open]:bg-muted/50 [&>svg]:data-[state=open]:rotate-180" />
                  </div>
                  <AccordionContent className="bg-muted/20">
                      <div className="p-4 space-y-4">
                      <h4 className="font-semibold">Order Items</h4>
                      {order.items.map((item, index) => {
                          const product = getProductById(item.productId);
                          const placeholderImage = product ? getPlaceholderImage(product.imageId) : undefined;
                          return (
                          <div key={index} className="flex items-center gap-4">
                              <div className="relative w-12 h-12 rounded-md overflow-hidden">
                              {placeholderImage ? (
                                  <Image
                                  src={placeholderImage.imageUrl}
                                  alt={product?.name || ''}
                                  fill
                                  sizes="48px"
                                  className="object-cover"
                                  />
                              ) : <div className="w-full h-full bg-muted" />}
                              </div>
                              <div className="flex-1">
                              <p className="font-medium text-sm">{product?.name}</p>
                              {item.variant && <p className="text-xs text-muted-foreground">Variant: {item.variant}</p>}
                              <p className="text-xs text-muted-foreground">{item.quantity} x {formatPrice(item.price)}</p>
                              </div>
                              <p className="font-medium text-sm">{formatPrice(item.price * item.quantity)}</p>
                          </div>
                          )
                      })}
                      </div>
                  </AccordionContent>
                </AccordionItem>
              </Card>
            ))}
          </Accordion>
        )}
      </div>
      <CancelOrderDialog 
        isOpen={!!orderToCancel}
        onOpenChange={(isOpen) => !isOpen && setOrderToCancel(null)}
        onConfirm={handleConfirmCancel}
      />
      <ViewQrCodeDialog
        isOpen={!!orderToShowQr}
        onOpenChange={(isOpen) => !isOpen && setOrderToShowQr(null)}
        orderId={orderToShowQr?.id}
        qrCodeValue={orderToShowQr?.qrCodeValue}
      />
    </>
  );
}
