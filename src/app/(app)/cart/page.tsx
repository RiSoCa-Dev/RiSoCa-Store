'use client';

import * as React from 'react';
import { useCart } from '@/context/cart-context';
import { getProducts, mockProducts } from '@/lib/mock-data';
import type { Product, CartItem } from '@/lib/types';
import { CartItemCard } from '@/components/cart/cart-item-card';
import { CartSummary } from '@/components/cart/cart-summary';
import { RecommendedProducts } from '@/components/cart/recommended-products';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { Checkbox } from '@/components/ui/checkbox';
import { Card, CardHeader, CardContent } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { CouponCodeInput } from '@/components/cart/coupon-code-input';
import { useIsMobile } from '@/hooks/use-mobile';
import { Skeleton } from '@/components/ui/skeleton';

type CartItemWithProduct = CartItem & { product: Product };

export default function CartPage() {
  const { cartItems, removeFromCart, updateCartItemQuantity } = useCart();
  const [products, setProducts] = React.useState<Product[]>([]);
  const [selectedItems, setSelectedItems] = React.useState<string[]>([]);
  const [loading, setLoading] = React.useState(true);
  const isMobile = useIsMobile();

  React.useEffect(() => {
    async function fetchProducts() {
      const allProducts = await getProducts();
      setProducts(allProducts);
      setLoading(false);
    }
    fetchProducts();
  }, []);

  const cartItemsWithProducts = React.useMemo<CartItemWithProduct[]>(() => {
    if (loading) return [];
    return cartItems
      .map(item => {
        const product = products.find(p => p.id === item.productId);
        return product ? { ...item, product } : null;
      })
      .filter((item): item is CartItemWithProduct => item !== null);
  }, [cartItems, products, loading]);
  
  React.useEffect(() => {
    // Auto-select all items when the component mounts or cartItems change
    const allItemKeys = cartItemsWithProducts.map(item => `${item.productId}-${item.variant || ''}`);
    setSelectedItems(allItemKeys);
  }, [cartItemsWithProducts]);

  const getItemKey = (item: CartItem) => `${item.productId}-${item.variant || ''}`;

  const handleSelectItem = (itemKey: string, isSelected: boolean) => {
    setSelectedItems(prev =>
      isSelected ? [...prev, itemKey] : prev.filter(key => key !== itemKey)
    );
  };

  const handleSelectAll = (isSelected: boolean) => {
    if (isSelected) {
      setSelectedItems(cartItemsWithProducts.map(getItemKey));
    } else {
      setSelectedItems([]);
    }
  };

  const isAllSelected =
    cartItemsWithProducts.length > 0 &&
    selectedItems.length === cartItemsWithProducts.length;

  const selectedCartItems = cartItemsWithProducts.filter(item =>
    selectedItems.includes(getItemKey(item))
  );

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <Skeleton className="h-9 w-48 mb-6" />
        <div className="grid grid-cols-1 lg:grid-cols-3 lg:gap-8">
          <div className="lg:col-span-2 space-y-4">
            {[1, 2, 3].map((i) => (
              <div key={i} className="border rounded-lg p-4">
                <div className="flex gap-4">
                  <Skeleton className="w-16 h-16 rounded-md" />
                  <div className="flex-1 space-y-2">
                    <Skeleton className="h-4 w-3/4" />
                    <Skeleton className="h-3 w-1/2" />
                    <Skeleton className="h-4 w-24" />
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="space-y-4">
            <Skeleton className="h-64 rounded-lg" />
          </div>
        </div>
      </div>
    );
  }

  if (cartItems.length === 0) {
    return (
      <div className="container mx-auto flex flex-col items-center justify-center py-24 text-center">
        <h1 className="text-2xl font-bold mb-4">Your cart is empty.</h1>
        <p className="text-muted-foreground mb-8">
          Looks like you haven't added anything to your cart yet.
        </p>
        <Button asChild>
          <Link href="/">Start Shopping</Link>
        </Button>
        <Separator className="my-12" />
        <RecommendedProducts
          products={mockProducts}
          currentCartIds={[]}
          count={8}
        />
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-6">Your Cart</h1>
      <div className="grid grid-cols-1 lg:grid-cols-3 lg:gap-8">
        <div className="lg:col-span-2">
          <Card className="mb-4">
            <CardHeader className="flex flex-row items-center justify-between p-4">
               <div className="flex items-center gap-3">
                 <Checkbox
                    id="select-all"
                    checked={isAllSelected}
                    onCheckedChange={checked => handleSelectAll(!!checked)}
                  />
                  <label htmlFor="select-all" className="text-sm font-medium">
                    Select All ({cartItems.length} items)
                  </label>
               </div>
            </CardHeader>
            <CardContent className="p-0">
              <div className="divide-y">
                {cartItemsWithProducts.map(item => (
                  <CartItemCard
                    key={getItemKey(item)}
                    item={item}
                    isSelected={selectedItems.includes(getItemKey(item))}
                    onSelectItem={handleSelectItem}
                    onRemove={() => removeFromCart(item.productId, item.variant)}
                    onUpdateQuantity={(quantity) => updateCartItemQuantity(item.productId, quantity, item.variant)}
                  />
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="relative">
          <div className="lg:sticky lg:top-20 space-y-4">
            <CartSummary items={selectedCartItems} />
            {!isMobile && <CouponCodeInput />}
          </div>
        </div>
      </div>
      <Separator className="my-12" />
      <RecommendedProducts 
        products={products} 
        currentCartIds={cartItems.map(i => i.productId)} 
      />
    </div>
  );
}
