'use client';

import * as React from 'react';
import { AdminHeader } from '@/components/admin/admin-header';

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="dark bg-background text-foreground min-h-screen flex flex-col">
      <AdminHeader />
      <main className="flex-1 p-4 lg:p-6">{children}</main>
    </div>
  );
}
