import { products } from '@/lib/data';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import AddToCartButton from '@/components/add-to-cart-button';

export async function generateStaticParams() {
  return products.map(product => ({
    id: product.id,
  }));
}

export async function generateMetadata({ params }: { params: { id: string } }) {
  const product = products.find(p => p.id === params.id);
  if (!product) {
    return {
      title: 'Product not found',
    };
  }
  return {
    title: `${product.name} - TulisHub`,
    description: product.description,
  };
}

export default function ProductPage({ params }: { params: { id: string } }) {
  const product = products.find(p => p.id === params.id);

  if (!product) {
    notFound();
  }

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
        <div className="relative aspect-square">
          <Image
            src={product.image}
            alt={product.name}
            layout="fill"
            objectFit="cover"
            className="rounded-lg shadow-lg"
            data-ai-hint={product.aiHint}
          />
        </div>
        <div className="flex flex-col justify-center">
          <h1 className="font-headline text-3xl md:text-4xl lg:text-5xl mb-4">{product.name}</h1>
          <p className="text-2xl text-primary font-bold mb-6">${product.price.toFixed(2)}</p>
          <p className="text-muted-foreground text-lg mb-8">{product.description}</p>
          
          <AddToCartButton product={product} />

        </div>
      </div>
    </div>
  );
}
