"use client";

import Link from 'next/link';
import { Logo } from '@/components/layout/logo';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Search, User, LogOut, ShoppingBag, CircleDotDashed } from 'lucide-react';
import { CartIcon } from '@/components/cart/cart-icon';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { useOrders } from '@/context/order-context';

function UserNav() {
  const { orders } = useOrders();
  const hasPendingOrders = orders.some(o => o.status === 'pending');

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="icon" aria-label="User Account" className="relative">
          <User className="h-5 w-5" />
           {hasPendingOrders && (
            <span className="absolute top-1 right-1 flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span>
            </span>
          )}
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-56">
        <DropdownMenuLabel>
          <p>My Account</p>
          <p className="text-xs text-muted-foreground font-normal">Guest User</p>
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuItem asChild>
           <Link href="/profile">
            <ShoppingBag className="mr-2 h-4 w-4" />
            <span>Orders</span>
             {hasPendingOrders && <span className="ml-auto text-xs text-red-500">New</span>}
          </Link>
        </DropdownMenuItem>
        <DropdownMenuItem disabled>
          <CircleDotDashed className="mr-2 h-4 w-4" />
          <span>Track Order</span>
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem disabled>
          <LogOut className="mr-2 h-4 w-4" />
          <span>Log Out</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

function MainNav() {
  return (
     <nav className="hidden md:flex items-center space-x-2 lg:space-x-4 ml-6">
    </nav>
  )
}

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center">
        <Logo />
        <MainNav />
        <div className="flex flex-1 items-center justify-end space-x-2">
          <div className="hidden lg:flex w-full max-w-sm items-center">
            <div className="relative w-full">
                <Input
                type="search"
                placeholder="Search products..."
                className="h-10 pl-10 border-r-0 rounded-r-none focus-visible:ring-0 focus-visible:ring-offset-0"
                />
               <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
             </div>
            <Button
              type="submit"
              size="icon"
              className="h-10 w-10 rounded-l-none"
              aria-label="Search"
            >
              <Search className="h-5 w-5" />
            </Button>
          </div>
          <div className="flex items-center gap-2">
             <CartIcon />
             <UserNav />
          </div>
        </div>
      </div>
    </header>
  );
}