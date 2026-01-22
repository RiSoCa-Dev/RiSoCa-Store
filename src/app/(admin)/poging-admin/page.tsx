'use client';

import * as React from 'react';
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from "@/components/ui/card";
import { DollarSign, ShoppingBag, Users, Activity } from "lucide-react";
import { useOrders, OrderProvider } from '@/context/order-context';
import type { Order } from '@/lib/types';
import { formatPrice } from '@/lib/utils';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Badge } from '@/components/ui/badge';
import { format } from 'date-fns';


function AdminStats({ orders }: { orders: Order[] }) {
    const totalRevenue = orders
        .filter(order => order.status === 'paid')
        .reduce((sum, order) => sum + order.total, 0);

    const salesCount = orders.filter(order => order.status === 'paid').length;
    
    const pendingOrders = orders.filter(order => order.status === 'pending').length;

    return (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">
                        Total Revenue
                    </CardTitle>
                    <DollarSign className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">{formatPrice(totalRevenue)}</div>
                    <p className="text-xs text-muted-foreground">
                        Based on completed sales
                    </p>
                </CardContent>
            </Card>
            <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Sales</CardTitle>
                    <ShoppingBag className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">+{salesCount}</div>
                    <p className="text-xs text-muted-foreground">
                        Number of paid orders
                    </p>
                </CardContent>
            </Card>
            <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Pending Orders</CardTitle>
                    <Activity className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">{pendingOrders}</div>
                    <p className="text-xs text-muted-foreground">
                        Waiting for payment
                    </p>
                </CardContent>
            </Card>
            <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Active Users</CardTitle>
                    <Users className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">+1</div>
                    <p className="text-xs text-muted-foreground">
                        Currently guest user
                    </p>
                </CardContent>
            </Card>
        </div>
    );
}

function RecentOrders({ orders }: { orders: Order[] }) {
    const getBadgeVariant = (status: string) => {
        switch(status) {
          case 'pending': return 'destructive';
          case 'paid': return 'default';
          case 'cancelled': return 'secondary';
          default: return 'outline';
        }
    }

    return (
        <Card>
            <CardHeader>
                <CardTitle>Recent Orders</CardTitle>
                <CardDescription>A list of the most recent orders.</CardDescription>
            </CardHeader>
            <CardContent>
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Order ID</TableHead>
                            <TableHead>Status</TableHead>
                            <TableHead>Date</TableHead>
                            <TableHead className="text-right">Amount</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {orders.slice(0, 5).map(order => (
                            <TableRow key={order.id}>
                                <TableCell className="font-mono text-sm">#{order.id.split('_')[1]}</TableCell>
                                <TableCell>
                                    <Badge variant={getBadgeVariant(order.status)} className="capitalize">
                                        {order.status}
                                    </Badge>
                                </TableCell>
                                <TableCell>{format(new Date(order.createdAt), 'MMMM d, yyyy')}</TableCell>
                                <TableCell className="text-right font-medium">{formatPrice(order.total)}</TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </CardContent>
        </Card>
    )
}

function AdminDashboard() {
  const { orders } = useOrders();

  return (
    <div className="space-y-4">
      <AdminStats orders={orders} />
      <RecentOrders orders={orders} />
    </div>
  )
}

export default function AdminPage() {
  return (
    <div className="space-y-4">
      <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
      <OrderProvider>
        <AdminDashboard />
      </OrderProvider>
    </div>
  );
}
