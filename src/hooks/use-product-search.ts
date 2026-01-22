import { useMemo } from 'react';
import type { Product } from '@/lib/types';

export function useProductSearch(products: Product[], searchQuery: string) {
  const filteredProducts = useMemo(() => {
    if (!searchQuery.trim()) {
      return products;
    }

    const query = searchQuery.toLowerCase().trim();
    
    return products.filter((product) => {
      const matchesName = product.name.toLowerCase().includes(query);
      const matchesDescription = product.description.toLowerCase().includes(query);
      const matchesCategory = product.category.toLowerCase().includes(query);
      const matchesBarcode = product.barcode.includes(query);
      
      return matchesName || matchesDescription || matchesCategory || matchesBarcode;
    });
  }, [products, searchQuery]);

  return filteredProducts;
}
