import Link from 'next/link';
import { Store } from 'lucide-react';

export function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2" aria-label="RiSoCa Store Home">
      <div className="rounded-lg bg-primary p-2 text-primary-foreground">
        <Store className="h-6 w-6" />
      </div>
      <span className="text-xl font-bold tracking-wider text-primary font-headline">
        RiSoCa Store
      </span>
    </Link>
  );
}
