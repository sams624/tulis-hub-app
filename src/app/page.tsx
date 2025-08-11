import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { products } from '@/lib/data';
import ProductCard from '@/components/product-card';
import { ArrowRight } from 'lucide-react';

export default function Home() {
  const featuredProducts = products.slice(0, 4);

  return (
    <div className="space-y-12 md:space-y-16 lg:space-y-20">
      <section className="relative h-[60vh] w-full">
        <Image
          src="https://placehold.co/1600x900.png"
          alt="Modern stationery flatlay"
          layout="fill"
          objectFit="cover"
          className="z-0"
          data-ai-hint="stationery flatlay"
        />
        <div className="absolute inset-0 bg-primary/60" />
        <div className="relative z-10 flex h-full flex-col items-center justify-center text-center text-primary-foreground">
          <h1 className="font-headline text-5xl md:text-7xl lg:text-8xl tracking-wider">
            TulisHub
          </h1>
          <p className="mt-4 max-w-2xl text-lg md:text-xl">
            Discover a curated collection of fine stationery to inspire your creativity and elevate your workspace.
          </p>
          <Button asChild size="lg" className="mt-8 bg-accent text-accent-foreground hover:bg-accent/90 transition-transform hover:scale-105">
            <Link href="/category/pens-and-pencils">
              Shop Now <ArrowRight className="ml-2" />
            </Link>
          </Button>
        </div>
      </section>

      <section className="container mx-auto px-4">
        <h2 className="font-headline text-3xl md:text-4xl text-center mb-8">
          Featured Products
        </h2>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
        <div className="text-center mt-8">
            <Button asChild variant="outline">
                <Link href="/category/office-essentials">View All Products</Link>
            </Button>
        </div>
      </section>
      
      <section className="container mx-auto px-4">
        <Card className="overflow-hidden">
            <div className="grid md:grid-cols-2">
                <div className="p-8 md:p-12 flex flex-col justify-center">
                    <h3 className="font-headline text-2xl md:text-3xl mb-4">Need a hand?</h3>
                    <p className="mb-6 text-muted-foreground">Not sure what you need for your next novel, school project, or journal entry? Our new AI-powered Writing Assistant can help you find the perfect tools for the job.</p>
                    <Button asChild className="self-start bg-accent text-accent-foreground hover:bg-accent/90">
                        <Link href="/writing-assistant">Try the Assistant</Link>
                    </Button>
                </div>
                <div className="relative h-64 md:h-auto">
                     <Image
                        src="https://placehold.co/600x400.png"
                        alt="Person writing at a desk"
                        layout="fill"
                        objectFit="cover"
                        data-ai-hint="writing desk"
                    />
                </div>
            </div>
        </Card>
      </section>
    </div>
  );
}
