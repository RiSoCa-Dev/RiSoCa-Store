'use client';

import { Header } from '@/components/layout/header';
import { CartProvider } from '@/context/cart-context';
import { OrderProvider } from '@/context/order-context';
import { FavoritesProvider } from '@/context/favorites-context';
import { Footer } from '@/components/layout/footer';

function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <FavoritesProvider>
      <OrderProvider>
        <CartProvider>
          <div className="flex min-h-screen flex-col bg-background">
            <Header />
            <main className="flex-1 bg-muted/20">
              {children}
            </main>
            <Footer />
          </div>
        </CartProvider>
      </OrderProvider>
    </FavoritesProvider>
  )
}

export default function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <AppLayout>{children}</AppLayout>;
}
