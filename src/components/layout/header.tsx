"use client";

import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { Logo } from '@/components/layout/logo';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Search, User, LogOut, ShoppingBag, CircleDotDashed, Settings } from 'lucide-react';
import { CartIcon } from '@/components/cart/cart-icon';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { useOrders } from '@/context/order-context';
import { useIsMobile } from '@/hooks/use-mobile';
import { useDebounce } from '@/hooks/use-debounce';
import * as React from 'react';

function UserNav() {
  const { orders } = useOrders();
  const [hasPending, setHasPending] = React.useState(false);

  React.useEffect(() => {
    setHasPending(orders.some(o => o.status === 'pending'));
  }, [orders]);

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="icon" aria-label="User Account" className="relative">
          <User className="h-5 w-5" />
           {hasPending && (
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
            <Settings className="mr-2 h-4 w-4" />
            <span>Profile Settings</span>
          </Link>
        </DropdownMenuItem>
        <DropdownMenuItem asChild>
           <Link href="/profile/orders">
            <ShoppingBag className="mr-2 h-4 w-4" />
            <span>Orders</span>
             {hasPending && <span className="ml-auto text-xs text-red-500">New</span>}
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

function SearchInput({ onSearchChange, defaultValue }: { onSearchChange: (value: string) => void; defaultValue?: string }) {
  const [searchValue, setSearchValue] = React.useState(defaultValue || '');
  const debouncedSearch = useDebounce(searchValue, 300);

  React.useEffect(() => {
    if (defaultValue !== undefined && defaultValue !== searchValue) {
      setSearchValue(defaultValue);
    }
  }, [defaultValue]);

  React.useEffect(() => {
    onSearchChange(debouncedSearch);
  }, [debouncedSearch, onSearchChange]);

  return (
    <div className="relative w-full">
      <Input
        type="search"
        placeholder="Search products..."
        value={searchValue}
        onChange={(e) => setSearchValue(e.target.value)}
        className="h-10 pl-10 border-r-0 rounded-r-none focus-visible:ring-0 focus-visible:ring-offset-0"
      />
      <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
    </div>
  );
}

function MobileSearch() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [isOpen, setIsOpen] = React.useState(false);
  const [searchValue, setSearchValue] = React.useState(searchParams.get('search') || '');
  const debouncedSearch = useDebounce(searchValue, 300);

  React.useEffect(() => {
    const params = new URLSearchParams(searchParams.toString());
    if (debouncedSearch.trim()) {
      params.set('search', debouncedSearch);
    } else {
      params.delete('search');
    }
    router.push(`/?${params.toString()}`, { scroll: false });
  }, [debouncedSearch, router, searchParams]);

  return (
    <Sheet open={isOpen} onOpenChange={setIsOpen}>
      <SheetTrigger asChild>
        <Button variant="ghost" size="icon" aria-label="Search" className="lg:hidden">
          <Search className="h-5 w-5" />
        </Button>
      </SheetTrigger>
      <SheetContent side="top" className="h-[200px]">
        <SheetHeader>
          <SheetTitle>Search Products</SheetTitle>
        </SheetHeader>
        <div className="mt-6">
          <div className="relative">
            <Input
              type="search"
              placeholder="Search products..."
              value={searchValue}
              onChange={(e) => setSearchValue(e.target.value)}
              className="h-12 pl-10"
              autoFocus
            />
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}

export function Header() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const isMobile = useIsMobile();
  const [searchValue, setSearchValue] = React.useState(searchParams.get('search') || '');
  const debouncedSearch = useDebounce(searchValue, 300);

  React.useEffect(() => {
    const params = new URLSearchParams(searchParams.toString());
    if (debouncedSearch.trim()) {
      params.set('search', debouncedSearch);
    } else {
      params.delete('search');
    }
    router.push(`/?${params.toString()}`, { scroll: false });
  }, [debouncedSearch, router, searchParams]);

  const handleSearchChange = React.useCallback((value: string) => {
    setSearchValue(value);
  }, []);

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center">
        <Logo />
        <div className="flex flex-1 items-center justify-end space-x-2">
          <div className="hidden lg:flex w-full max-w-sm items-center">
            <SearchInput 
              onSearchChange={handleSearchChange}
              defaultValue={searchParams.get('search') || ''}
            />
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
            {isMobile && <MobileSearch />}
            <CartIcon />
            <UserNav />
          </div>
        </div>
      </div>
    </header>
  );
}
