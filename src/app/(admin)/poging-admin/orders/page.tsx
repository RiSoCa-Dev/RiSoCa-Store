'use client';

import * as React from 'react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { MoreHorizontal, Truck, QrCode } from 'lucide-react';
import { useOrders } from '@/context/order-context';
import { OrderProvider } from '@/context/order-context';
import { format } from 'date-fns';
import { formatPrice } from '@/lib/utils';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import { useToast } from '@/hooks/use-toast';
import { validateAdminAction } from '@/ai/flows/validate-admin-action';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { QrScanner } from '@/components/admin/qr-scanner';


function OrdersContent() {
  const { orders, updateOrderStatus } = useOrders();
  const { toast } = useToast();
  const [orderToUpdate, setOrderToUpdate] = React.useState<{ id: string; status: 'paid' | 'cancelled' } | null>(null);
  const [isAlertOpen, setAlertOpen] = React.useState(false);
  const [isValidationLoading, setValidationLoading] = React.useState(false);
  const [isScannerOpen, setScannerOpen] = React.useState(false);

  const getBadgeVariant = (status: string) => {
    switch (status) {
      case 'pending': return 'destructive';
      case 'paid': return 'default';
      case 'cancelled': return 'secondary';
      default: return 'outline';
    }
  };

  const handleUpdateClick = (id: string, status: 'paid' | 'cancelled') => {
    setOrderToUpdate({ id, status });
    setAlertOpen(true);
  };

  const handleConfirmUpdate = async () => {
    if (!orderToUpdate) return;
    
    setValidationLoading(true);

    const order = orders.find(o => o.id === orderToUpdate.id);
    if (!order) {
        toast({
            variant: "destructive",
            title: "Error",
            description: "Order not found.",
        });
        setValidationLoading(false);
        return;
    }
    
    // For simplicity, we'll just use the first item for validation demonstration
    const firstItem = order.items[0];

    try {
        const validation = await validateAdminAction({
            actionType: orderToUpdate.status === 'paid' ? 'MARK_ORDER_PAID' : 'CANCEL_ORDER',
            orderId: order.id,
            orderQuantity: firstItem.quantity,
            productId: firstItem.productId,
            currentStockLevel: 50, // Mock stock level
            businessRules: "Stock cannot go below zero. Cancelled orders do not affect stock."
        });

        if (validation.isValid) {
            updateOrderStatus(orderToUpdate.id, orderToUpdate.status);
            toast({
                title: 'Order Updated',
                description: `Order #${order.id.split('_')[1]} marked as ${orderToUpdate.status}.`,
            });
        } else {
             toast({
                variant: "destructive",
                title: "Action Invalid",
                description: validation.reason || "The requested action cannot be performed.",
            });
        }
    } catch(e) {
         toast({
            variant: "destructive",
            title: "AI Validation Failed",
            description: "Could not validate the action. Please try again.",
        });
    }

    setValidationLoading(false);
    setAlertOpen(false);
    setOrderToUpdate(null);
  };

  return (
    <>
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div className="space-y-1">
              <CardTitle className="flex items-center gap-2">
                <Truck className="h-5 w-5" />
                All Orders
              </CardTitle>
              <CardDescription>
                Manage and track all customer orders.
              </CardDescription>
            </div>
            <Dialog open={isScannerOpen} onOpenChange={setScannerOpen}>
                <DialogTrigger asChild>
                    <Button variant="outline">
                        <QrCode className="mr-2 h-4 w-4" />
                        Scan Order
                    </Button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-[425px]">
                    <DialogHeader>
                    <DialogTitle>Scan Customer Order QR Code</DialogTitle>
                    </DialogHeader>
                    <QrScanner onScanSuccess={() => setScannerOpen(false)} />
                </DialogContent>
            </Dialog>
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Order ID</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Items</TableHead>
                <TableHead className="text-right">Total</TableHead>
                <TableHead>
                  <span className="sr-only">Actions</span>
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {orders.map((order) => (
                <TableRow key={order.id}>
                  <TableCell className="font-mono text-sm">#{order.id.split('_')[1]}</TableCell>
                  <TableCell>{format(new Date(order.createdAt), 'MMMM d, yyyy')}</TableCell>
                  <TableCell>
                    <Badge variant={getBadgeVariant(order.status)} className="capitalize">
                      {order.status}
                    </Badge>
                  </TableCell>
                  <TableCell>{order.items.reduce((sum, item) => sum + item.quantity, 0)}</TableCell>
                  <TableCell className="text-right font-medium">{formatPrice(order.total)}</TableCell>
                  <TableCell className="text-right">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button aria-haspopup="true" size="icon" variant="ghost">
                          <MoreHorizontal className="h-4 w-4" />
                          <span className="sr-only">Toggle menu</span>
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuLabel>Actions</DropdownMenuLabel>
                        <DropdownMenuItem disabled={order.status !== 'pending'} onClick={() => handleUpdateClick(order.id, 'paid')}>
                          Mark as Paid
                        </DropdownMenuItem>
                        <DropdownMenuItem disabled={order.status !== 'pending'} onClick={() => handleUpdateClick(order.id, 'cancelled')}>
                          Cancel Order
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <AlertDialog open={isAlertOpen} onOpenChange={setAlertOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This action will update the order status to &quot;{orderToUpdate?.status}&quot;. This may affect inventory levels.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={handleConfirmUpdate} disabled={isValidationLoading}>
                {isValidationLoading ? 'Validating...' : 'Confirm'}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}


export default function OrdersPage() {
    return (
        <OrderProvider>
            <OrdersContent />
        </OrderProvider>
    )
}
