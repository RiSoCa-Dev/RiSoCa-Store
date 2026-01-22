'use client';

import * as React from 'react';
import { useSearchParams } from 'next/navigation';
import { ProductCard } from '@/components/products/product-card';
import { getProducts, getCategories } from '@/lib/mock-data';
import type { Product, Category } from '@/lib/types';
import { TopProductsCarousel } from '@/components/products/top-products-carousel';
import { slugify } from '@/lib/utils';
import { FeaturedCategories } from '@/components/home/featured-categories';
import { PageBanner } from '@/components/home/page-banner';
import { CategoryFilters } from '@/components/products/category-filters';
import { useFavorites } from '@/context/favorites-context';
import { useProductSearch } from '@/hooks/use-product-search';
import { ProductGridSkeleton } from '@/components/ui/product-skeleton';

export default function ProductsPage() {
  const searchParams = useSearchParams();
  const [products, setProducts] = React.useState<Product[]>([]);
  const [categories, setCategories] = React.useState<Category[]>([]);
  const [expandedProductId, setExpandedProductId] = React.useState<string | null>(null);
  const [selectedCategory, setSelectedCategory] = React.useState<string>('all');
  const [loading, setLoading] = React.useState(true);
  const { favoriteIds } = useFavorites();
  
  const searchQuery = searchParams.get('search') || '';
  const searchedProducts = useProductSearch(products, searchQuery);

  React.useEffect(() => {
    async function fetchData() {
      setLoading(true);
      try {
        const prods = await getProducts();
        const cats = await getCategories();
        setProducts(prods);
        setCategories(cats);
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, []);

  React.useEffect(() => {
    const categoryParam = searchParams.get('category');
    if (categoryParam) {
      setSelectedCategory(categoryParam);
    }
  }, [searchParams]);
  
  React.useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if ((event.target as HTMLElement).closest('[data-product-card-container]')) {
        return;
      }
      setExpandedProductId(null);
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const handleToggleExpand = (productId: string) => {
    setExpandedProductId(prevId => (prevId === productId ? null : productId));
  };

  const handleCategoryChange = (category: string) => {
    setSelectedCategory(category);
    const params = new URLSearchParams(searchParams.toString());
    if (category === 'all') {
      params.delete('category');
    } else {
      params.set('category', category);
    }
    window.history.pushState({}, '', `/?${params.toString()}`);
  };

  const getProductsForCategory = (categoryName: string) => {
    return searchedProducts.filter((p) => p.category === categoryName);
  };

  const filteredProducts = React.useMemo(() => {
    if (selectedCategory === 'all') {
      return searchedProducts;
    }
    return searchedProducts.filter((p) => p.category === selectedCategory);
  }, [searchedProducts, selectedCategory]);
  
  const favoriteProducts = React.useMemo(() => {
    return searchedProducts.filter(p => favoriteIds.includes(p.id));
  }, [searchedProducts, favoriteIds]);

  const topProducts = React.useMemo(() => {
    return searchedProducts.slice(0, 5);
  }, [searchedProducts]);

  const hasSearchOrFilter = searchQuery.trim() !== '' || selectedCategory !== 'all';

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="py-2">
          <div className="h-20 bg-muted/20 rounded-lg animate-pulse mb-4" />
        </div>
        <div className="py-4">
          <div className="h-12 bg-muted/20 rounded-lg animate-pulse mb-8" />
        </div>
        <ProductGridSkeleton count={10} />
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="hidden lg:grid grid-cols-5 gap-4 py-2">
        <PageBanner 
          imageUrl="https://picsum.photos/seed/promo1/400/600"
          title="Big Sale"
          description="Save up to 50% on selected items."
          imageHint="sale items"
          className="col-span-1"
        />
        <div className="col-span-3">
          <TopProductsCarousel products={topProducts} />
        </div>
        <PageBanner 
          imageUrl="https://picsum.photos/seed/promo2/400/600"
          title="New Arrivals"
          description="Check out our latest products."
          imageHint="new products"
          className="col-span-1"
        />
      </div>
      <div className="lg:hidden py-2">
          <TopProductsCarousel products={topProducts} />
      </div>
      
      <div className="py-2">
        <FeaturedCategories categories={categories} />
      </div>

      <div className="py-4">
        <CategoryFilters 
          categories={categories}
          selectedCategory={selectedCategory}
          onSelectCategory={handleCategoryChange}
        />
      </div>

      {hasSearchOrFilter && (
        <div className="mb-6">
          <p className="text-sm text-muted-foreground">
            {searchQuery.trim() && (
              <span>Search results for &quot;{searchQuery}&quot;</span>
            )}
            {searchQuery.trim() && selectedCategory !== 'all' && ' • '}
            {selectedCategory !== 'all' && (
              <span>Filtered by: {selectedCategory}</span>
            )}
            {' '}({filteredProducts.length} {filteredProducts.length === 1 ? 'product' : 'products'})
          </p>
        </div>
      )}

      <div className="space-y-12">
        {hasSearchOrFilter ? (
          filteredProducts.length > 0 ? (
            <section className="scroll-mt-20">
              <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-5 justify-center items-start gap-x-8 gap-y-16">
                {filteredProducts.map((product) => (
                  <ProductCard 
                    key={product.id} 
                    product={product}
                    isExpanded={expandedProductId === product.id}
                    onToggleExpand={() => handleToggleExpand(product.id)}
                  />
                ))}
              </div>
            </section>
          ) : (
            <div className="text-center py-16 border rounded-lg">
              <h2 className="text-xl font-semibold mb-2">No products found</h2>
              <p className="text-muted-foreground mb-6">
                {searchQuery.trim() 
                  ? `No products match your search "${searchQuery}". Try different keywords.`
                  : `No products found in ${selectedCategory}. Try selecting a different category.`}
              </p>
              <button
                onClick={() => {
                  setSelectedCategory('all');
                  window.history.pushState({}, '', '/');
                }}
                className="text-primary hover:underline"
              >
                Clear filters
              </button>
            </div>
          )
        ) : (
          <>
            {favoriteProducts.length > 0 && (
              <section id="favorites" className="scroll-mt-20">
                <h2 className="text-2xl font-bold tracking-tight text-foreground/90 mb-6">
                  My Favorites
                </h2>
                <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-5 justify-center items-start gap-x-8 gap-y-16">
                  {favoriteProducts.map((product) => (
                    <ProductCard 
                      key={product.id} 
                      product={product}
                      isExpanded={expandedProductId === product.id}
                      onToggleExpand={() => handleToggleExpand(product.id)}
                    />
                  ))}
                </div>
              </section>
            )}
            {categories.map((category) => {
              const categoryProducts = getProductsForCategory(category.name);
              if (categoryProducts.length === 0) return null;
              
              return (
                <section key={category.id} id={slugify(category.name)} className="scroll-mt-20">
                  <h2 className="text-2xl font-bold tracking-tight text-foreground/90 mb-6">
                    {category.name}
                  </h2>
                  <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-5 justify-center items-start gap-x-8 gap-y-16">
                    {categoryProducts.map((product) => (
                      <ProductCard 
                        key={product.id} 
                        product={product}
                        isExpanded={expandedProductId === product.id}
                        onToggleExpand={() => handleToggleExpand(product.id)}
                      />
                    ))}
                  </div>
                </section>
              );
            })}
          </>
        )}
      </div>
    </div>
  );
}
