'use client';

import { useSearchParams } from 'next/navigation';
import { products } from '@/lib/data';
import ProductCard from '@/components/product-card';
import { Suspense } from 'react';
import { SearchX } from 'lucide-react';

function SearchResults() {
  const searchParams = useSearchParams();
  const query = searchParams.get('q');

  const filteredProducts = query
    ? products.filter(
        product =>
          product.name.toLowerCase().includes(query.toLowerCase()) ||
          product.description.toLowerCase().includes(query.toLowerCase())
      )
    : [];

  if (!query) {
    return (
      <div className="text-center py-12">
        <h2 className="text-2xl font-headline">Search for products</h2>
        <p className="text-muted-foreground">
          Enter a search term in the bar above to find what you're looking for.
        </p>
      </div>
    );
  }

  return (
    <div>
      <h1 className="font-headline text-4xl text-center mb-8">
        Search Results for &quot;{query}&quot;
      </h1>
      {filteredProducts.length > 0 ? (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {filteredProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="text-center py-12">
            <SearchX className="mx-auto h-24 w-24 text-muted-foreground mb-4" />
          <h2 className="text-2xl font-headline">No products found</h2>
          <p className="text-muted-foreground">
            We couldn&apos;t find any products matching your search.
          </p>
        </div>
      )}
    </div>
  );
}

export default function SearchPage() {
    return (
        <div className="container mx-auto px-4 py-12">
            <Suspense fallback={<div>Loading...</div>}>
                <SearchResults />
            </Suspense>
        </div>
    );
}
