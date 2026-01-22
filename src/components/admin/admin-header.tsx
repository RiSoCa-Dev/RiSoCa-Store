'use client';

import * as React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { Package2 } from 'lucide-react';

const navItems = [
  { href: '/poging-admin', label: 'Dashboard' },
  { href: '/poging-admin/inventory', label: 'Inventory' },
  { href: '/poging-admin/orders', label: 'Orders' },
];

function NavLinks() {
  const pathname = usePathname();

  const isActive = (href: string) => {
    if (href === '/poging-admin') return pathname === href;
    return pathname.startsWith(href);
  };

  return (
    <nav className="flex items-center gap-6 text-sm font-medium">
      {navItems.map(({ href, label }) => (
        <Link
          key={href}
          href={href}
          className={cn(
            'transition-colors hover:text-foreground',
            isActive(href) ? 'text-foreground' : 'text-muted-foreground'
          )}
        >
          {label}
        </Link>
      ))}
    </nav>
  );
}


export function AdminHeader() {
  return (
    <header className="sticky top-0 flex h-16 items-center justify-between border-b bg-background px-4 md:px-6 z-50">
       <Link
          href="/poging-admin"
          className="flex items-center gap-2"
        >
          <Package2 className="h-6 w-6 text-primary" />
          <span className="text-lg font-bold">RiSoCa Admin</span>
        </Link>
      <NavLinks />
    </header>
  );
}
