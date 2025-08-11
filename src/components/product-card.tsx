import Link from 'next/link';
import Image from 'next/image';
import { Card, CardContent, CardFooter, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from './ui/button';
import type { Product } from '@/lib/data';
import { Eye } from 'lucide-react';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <Card className="flex flex-col overflow-hidden transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
      <Link href={`/products/${product.id}`} className="flex-grow">
        <CardContent className="p-0">
          <div className="relative aspect-square w-full">
            <Image
              src={product.image}
              alt={product.name}
              layout="fill"
              objectFit="cover"
              data-ai-hint={product.aiHint}
            />
          </div>
        </CardContent>
        <div className="p-4 flex-grow flex flex-col">
            <CardTitle className="font-headline text-lg mb-1 h-14 overflow-hidden">{product.name}</CardTitle>
            <CardDescription className="text-primary font-semibold text-base mb-2">
              ${product.price.toFixed(2)}
            </CardDescription>
        </div>
      </Link>
      <CardFooter className="p-4 pt-0">
          <Button asChild size="sm" className="w-full">
            <Link href={`/products/${product.id}`}>
              <Eye className="mr-2 h-4 w-4" /> View Details
            </Link>
          </Button>
      </CardFooter>
    </Card>
  );
}
