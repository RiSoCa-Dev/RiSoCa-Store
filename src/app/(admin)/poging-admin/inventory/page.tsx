
'use client';

import * as React from 'react';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import { MoreHorizontal, QrCode, Search, Trash2, Box, Barcode, Pencil } from 'lucide-react';
import { getProducts, getCategories, createProduct } from '@/lib/mock-data';
import type { Product, Category } from '@/lib/types';
import { formatPrice } from '@/lib/utils';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { QrScanner } from '@/components/admin/qr-scanner';
import { AddProductDialog } from '@/components/admin/add-product-dialog';
import { EditProductDialog } from '@/components/admin/edit-product-dialog';
import { Separator } from '@/components/ui/separator';
import { useToast } from '@/hooks/use-toast';
import { updateProduct, deleteProduct } from '@/lib/mock-data';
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

export default function InventoryPage() {
  const [products, setProducts] = React.useState<Product[]>([]);
  const [categories, setCategories] = React.useState<Category[]>([]);
  const [loading, setLoading] = React.useState(true);
  const [isScannerOpen, setScannerOpen] = React.useState(false);
  const [searchTerm, setSearchTerm] = React.useState('');
  const [sortOrder, setSortOrder] = React.useState('name-asc');
  const [productToDelete, setProductToDelete] = React.useState<Product | null>(null);
  const { toast } = useToast();

  const loadProducts = React.useCallback(async () => {
    const allProducts = await getProducts();
    setProducts(allProducts);
  }, []);

  React.useEffect(() => {
    async function fetchData() {
      const [allProducts, allCategories] = await Promise.all([
        getProducts(),
        getCategories(),
      ]);
      setProducts(allProducts);
      setCategories(allCategories);
      setLoading(false);
    }
    fetchData();
  }, []);
  
  React.useEffect(() => {
    async function fetchData() {
      const [allProducts, allCategories] = await Promise.all([
        getProducts(),
        getCategories(),
      ]);
      setProducts(allProducts);
      setCategories(allCategories);
      setLoading(false);
    }
    fetchData();
  }, []);

  const filteredAndSortedProducts = React.useMemo(() => {
    return products
      .filter(p => p.name.toLowerCase().includes(searchTerm.toLowerCase()))
      .sort((a, b) => {
        switch (sortOrder) {
          case 'name-asc':
            return a.name.localeCompare(b.name);
          case 'name-desc':
            return b.name.localeCompare(a.name);
          case 'price-asc':
            return a.price - b.price;
          case 'price-desc':
            return b.price - a.price;
          case 'category-asc':
            return a.category.localeCompare(b.category);
          case 'category-desc':
            return b.category.localeCompare(a.category);
          default:
            return 0;
        }
      });
  }, [products, searchTerm, sortOrder]);


  if (loading) {
    return <p>Loading inventory...</p>;
  }

  return (
    <>
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                  <div className="relative">
                      <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                      <Input 
                          placeholder="Search products..." 
                          className="pl-8 w-64"
                          value={searchTerm}
                          onChange={(e) => setSearchTerm(e.target.value)}
                      />
                  </div>
                  <Select value={sortOrder} onValueChange={setSortOrder}>
                      <SelectTrigger className="w-[180px]">
                          <SelectValue placeholder="Sort by" />
                      </SelectTrigger>
                      <SelectContent>
                          <SelectItem value="name-asc">Name (A-Z)</SelectItem>
                          <SelectItem value="name-desc">Name (Z-A)</SelectItem>
                          <SelectItem value="price-asc">Price (Low to High)</SelectItem>
                          <SelectItem value="price-desc">Price (High to Low)</SelectItem>
                          <SelectItem value="category-asc">Category (A-Z)</SelectItem>
                          <SelectItem value="category-desc">Category (Z-A)</SelectItem>
                      </SelectContent>
                  </Select>
              </div>
              <div className="flex items-center gap-2">
                <AddProductDialog
                  onProductAdded={async (productData) => {
                    try {
                      await createProduct(productData);
                      await loadProducts();
                      toast({
                        title: 'Success',
                        description: 'Product has been added successfully.',
                      });
                    } catch (error) {
                      toast({
                        variant: 'destructive',
                        title: 'Error',
                        description: 'Failed to add product. Please try again.',
                      });
                    }
                  }}
                />
                <Dialog open={isScannerOpen} onOpenChange={setScannerOpen}>
                    <DialogTrigger asChild>
                        <Button variant="outline">
                            <QrCode className="mr-2 h-4 w-4" />
                            Scan
                        </Button>
                    </DialogTrigger>
                    <DialogContent className="sm:max-w-[425px]">
                        <DialogHeader>
                        <DialogTitle>Scan Product QR or Barcode</DialogTitle>
                        </DialogHeader>
                        <QrScanner onScanSuccess={() => setScannerOpen(false)} />
                    </DialogContent>
                </Dialog>
            </div>
          </div>
          <CardDescription className="mt-2">
            A list of all products currently in your inventory. You can edit or delete items as needed.
          </CardDescription>
        </CardHeader>
        <CardContent>
           <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Product Name</TableHead>
                <TableHead>Category</TableHead>
                <TableHead>Cost</TableHead>
                <TableHead>Price</TableHead>
                <TableHead>Stock</TableHead>
                <TableHead>Barcode</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredAndSortedProducts.map(product => (
                <TableRow key={product.id}>
                  <TableCell className="font-medium">{product.name}</TableCell>
                  <TableCell>{product.category}</TableCell>
                  <TableCell>{formatPrice(product.cost)}</TableCell>
                  <TableCell>{formatPrice(product.price)}</TableCell>
                  <TableCell>{product.stock}</TableCell>
                  <TableCell className="font-mono text-xs">{product.barcode}</TableCell>
                  <TableCell className="text-right">
                    <div className="flex items-center justify-end gap-2">
                      <EditProductDialog
                        product={product}
                        onProductUpdated={async (productId, productData) => {
                          try {
                            await updateProduct(productId, productData);
                            await loadProducts();
                            toast({
                              title: 'Success',
                              description: 'Product has been updated successfully.',
                            });
                          } catch (error) {
                            toast({
                              variant: 'destructive',
                              title: 'Error',
                              description: 'Failed to update product. Please try again.',
                            });
                          }
                        }}
                      />
                      <Button 
                        size="icon" 
                        variant="ghost" 
                        className="text-destructive hover:text-destructive"
                        onClick={() => setProductToDelete(product)}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <AlertDialog open={!!productToDelete} onOpenChange={(open) => !open && setProductToDelete(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone. This will permanently delete the product &quot;{productToDelete?.name}&quot; from your inventory.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={async () => {
                if (productToDelete) {
                  try {
                    await deleteProduct(productToDelete.id);
                    await loadProducts();
                    toast({
                      title: 'Product Deleted',
                      description: `${productToDelete.name} has been deleted.`,
                    });
                    setProductToDelete(null);
                  } catch (error) {
                    toast({
                      variant: 'destructive',
                      title: 'Error',
                      description: 'Failed to delete product. Please try again.',
                    });
                  }
                }
              }}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
