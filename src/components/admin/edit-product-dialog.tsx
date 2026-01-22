'use client';

import * as React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { QrCode, Plus, X, Pencil } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import type { Product, Category, ProductVariant } from '@/lib/types';
import { getCategories } from '@/lib/mock-data';

const productFormSchema = z.object({
  name: z.string().min(2, {
    message: 'Product name must be at least 2 characters.',
  }),
  description: z.string().min(5, {
    message: 'Description must be at least 5 characters.',
  }),
  category: z.string().min(1, {
    message: 'Please select a category.',
  }),
  cost: z.coerce.number().min(0.01, {
    message: 'Cost must be greater than 0.',
  }),
  price: z.coerce.number().min(0.01, {
    message: 'Price must be greater than 0.',
  }),
  stock: z.coerce.number().int().min(0, {
    message: 'Stock must be a non-negative integer.',
  }),
  barcode: z.string().min(1, {
    message: 'Barcode is required.',
  }),
  variants: z.array(z.object({
    name: z.string().min(1),
    stock: z.coerce.number().int().min(0),
  })).optional(),
});

type ProductFormValues = z.infer<typeof productFormSchema>;

interface EditProductDialogProps {
  product: Product;
  onProductUpdated: (productId: string, productData: Partial<Omit<Product, 'id' | 'imageId'>>) => void;
  trigger?: React.ReactNode;
}

export function EditProductDialog({ product, onProductUpdated, trigger }: EditProductDialogProps) {
  const [isOpen, setIsOpen] = React.useState(false);
  const [isScannerOpen, setIsScannerOpen] = React.useState(false);
  const [categories, setCategories] = React.useState<Category[]>([]);
  const [variants, setVariants] = React.useState<Array<{ name: string; stock: number }>>(
    product.variants?.map(v => ({ name: v.name, stock: v.stock })) || []
  );
  const { toast } = useToast();

  React.useEffect(() => {
    async function loadCategories() {
      const cats = await getCategories();
      setCategories(cats);
    }
    loadCategories();
  }, []);

  const form = useForm<ProductFormValues>({
    resolver: zodResolver(productFormSchema),
    defaultValues: {
      name: product.name,
      description: product.description,
      category: product.category,
      cost: product.cost,
      price: product.price,
      stock: product.stock,
      barcode: product.barcode,
      variants: product.variants?.map(v => ({ name: v.name, stock: v.stock })) || [],
    },
  });

  React.useEffect(() => {
    if (isOpen) {
      form.reset({
        name: product.name,
        description: product.description,
        category: product.category,
        cost: product.cost,
        price: product.price,
        stock: product.stock,
        barcode: product.barcode,
        variants: product.variants?.map(v => ({ name: v.name, stock: v.stock })) || [],
      });
      setVariants(product.variants?.map(v => ({ name: v.name, stock: v.stock })) || []);
    }
  }, [isOpen, product, form]);

  const handleBarcodeScan = (barcode: string) => {
    form.setValue('barcode', barcode);
    setIsScannerOpen(false);
    toast({
      title: 'Barcode Scanned',
      description: `Barcode ${barcode} has been updated in the form.`,
    });
  };

  const addVariant = () => {
    setVariants([...variants, { name: '', stock: 0 }]);
  };

  const removeVariant = (index: number) => {
    setVariants(variants.filter((_, i) => i !== index));
  };

  const updateVariant = (index: number, field: 'name' | 'stock', value: string | number) => {
    const updated = [...variants];
    updated[index] = { ...updated[index], [field]: value };
    setVariants(updated);
  };

  function onSubmit(data: ProductFormValues) {
    const productData: Partial<Omit<Product, 'id' | 'imageId'>> = {
      name: data.name,
      description: data.description,
      category: data.category,
      cost: data.cost,
      price: data.price,
      stock: data.stock,
      barcode: data.barcode,
      variants: variants.length > 0 ? variants.map(v => ({
        name: v.name,
        stock: v.stock,
      })) : undefined,
    };

    onProductUpdated(product.id, productData);
    toast({
      title: 'Product Updated',
      description: `${data.name} has been updated successfully.`,
    });
    
    setIsOpen(false);
  }

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        {trigger || <Button variant="ghost" size="icon">
          <Pencil className="h-4 w-4" />
        </Button>}
      </DialogTrigger>
      <DialogContent className="sm:max-w-[600px] max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Edit Product</DialogTitle>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <div className="grid grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Product Name</FormLabel>
                    <FormControl>
                      <Input placeholder="Enter product name" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="category"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Category</FormLabel>
                    <Select onValueChange={field.onChange} value={field.value}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Select category" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {categories.map((category) => (
                          <SelectItem key={category.id} value={category.name}>
                            {category.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <FormField
              control={form.control}
              name="description"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Description</FormLabel>
                  <FormControl>
                    <Textarea placeholder="Enter product description" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div className="grid grid-cols-3 gap-4">
              <FormField
                control={form.control}
                name="cost"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Cost</FormLabel>
                    <FormControl>
                      <Input type="number" step="0.01" placeholder="0.00" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="price"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Price</FormLabel>
                    <FormControl>
                      <Input type="number" step="0.01" placeholder="0.00" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="stock"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Stock</FormLabel>
                    <FormControl>
                      <Input type="number" placeholder="0" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <FormField
              control={form.control}
              name="barcode"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Barcode</FormLabel>
                  <FormControl>
                    <div className="flex gap-2">
                      <Input placeholder="Enter barcode" {...field} />
                      <Dialog open={isScannerOpen} onOpenChange={setIsScannerOpen}>
                        <DialogTrigger asChild>
                          <Button type="button" variant="outline" size="icon">
                            <QrCode className="h-4 w-4" />
                          </Button>
                        </DialogTrigger>
                        <DialogContent className="sm:max-w-[425px]">
                          <DialogHeader>
                            <DialogTitle>Scan Barcode</DialogTitle>
                          </DialogHeader>
                          <BarcodeScanner onScanSuccess={handleBarcodeScan} />
                        </DialogContent>
                      </Dialog>
                    </div>
                  </FormControl>
                  <FormDescription>
                    Enter barcode manually or scan using the QR code scanner.
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div>
              <div className="flex items-center justify-between mb-2">
                <FormLabel>Product Variants (Optional)</FormLabel>
                <Button type="button" variant="outline" size="sm" onClick={addVariant}>
                  <Plus className="h-4 w-4 mr-1" />
                  Add Variant
                </Button>
              </div>
              {variants.length > 0 && (
                <div className="space-y-2">
                  {variants.map((variant, index) => (
                    <div key={index} className="flex gap-2 items-end">
                      <div className="flex-1">
                        <Input
                          placeholder="Variant name"
                          value={variant.name}
                          onChange={(e) => updateVariant(index, 'name', e.target.value)}
                        />
                      </div>
                      <div className="w-24">
                        <Input
                          type="number"
                          placeholder="Stock"
                          value={variant.stock}
                          onChange={(e) => updateVariant(index, 'stock', parseInt(e.target.value) || 0)}
                        />
                      </div>
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        onClick={() => removeVariant(index)}
                      >
                        <X className="h-4 w-4" />
                      </Button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="flex justify-end gap-2">
              <Button type="button" variant="outline" onClick={() => setIsOpen(false)}>
                Cancel
              </Button>
              <Button type="submit">Update Product</Button>
            </div>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}

function BarcodeScanner({ onScanSuccess }: { onScanSuccess: (barcode: string) => void }) {
  const scannerRef = React.useRef<HTMLDivElement>(null);
  const [isScanning, setIsScanning] = React.useState(false);

  React.useEffect(() => {
    if (!scannerRef.current || !isScanning) return;

    const { Html5QrcodeScanner, Html5QrcodeSupportedFormats } = require('html5-qrcode');
    
    const scanner = new Html5QrcodeScanner(
      scannerRef.current.id,
      {
        qrbox: {
          width: 250,
          height: 250,
        },
        fps: 10,
        supportedFormats: [
          Html5QrcodeSupportedFormats.QR_CODE,
          Html5QrcodeSupportedFormats.EAN_13,
          Html5QrcodeSupportedFormats.EAN_8,
          Html5QrcodeSupportedFormats.UPC_A,
          Html5QrcodeSupportedFormats.UPC_E,
        ],
      },
      false
    );

    const handleSuccess = (decodedText: string) => {
      scanner.clear();
      onScanSuccess(decodedText);
      setIsScanning(false);
    };

    const handleError = () => {
      // Silently handle errors
    };

    scanner.render(handleSuccess, handleError);
    setIsScanning(true);

    return () => {
      if (scanner) {
        scanner.clear().catch(() => {});
      }
    };
  }, [isScanning, onScanSuccess]);

  return <div id="barcode-scanner-edit" ref={scannerRef}></div>;
}
