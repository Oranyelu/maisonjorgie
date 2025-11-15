import Image from 'next/image';
import Link from 'next/link';
import type { Product } from '@/lib/types';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Button } from '@/components/ui/button';
import { Heart } from 'lucide-react';
import { cn } from '@/lib/utils';

export function ProductCard({
  product,
  className,
}: {
  product: Product;
  className?: string;
}) {
  const primaryImage = PlaceHolderImages.find(
    (img) => img.id === product.images[0]
  );

  return (
    <div className={cn('group relative animate-fade-in', className)}>
      <div className="overflow-hidden bg-muted aspect-[3/4]">
        <Link href={`/products/${product.slug}`} className="block">
          {primaryImage && (
            <Image
              src={primaryImage.imageUrl}
              alt={product.name}
              width={800}
              height={1200}
              className="h-full w-full object-cover object-center transition-transform duration-300 ease-in-out group-hover:scale-105"
              data-ai-hint={primaryImage.imageHint}
            />
          )}
        </Link>
      </div>
      <div className="absolute top-3 right-3 z-10">
        <Button
          variant="secondary"
          size="icon"
          className="rounded-full h-9 w-9 bg-background/60 backdrop-blur-sm hover:bg-background"
        >
          <Heart className="h-4 w-4 text-foreground/70" />
          <span className="sr-only">Add to wishlist</span>
        </Button>
      </div>
      <div className="mt-4">
        <h3 className="font-headline text-lg leading-tight text-foreground">
          <Link href={`/products/${product.slug}`}>
            <span aria-hidden="true" className="absolute inset-0" />
            {product.name}
          </Link>
        </h3>
        <p className="mt-1 text-sm text-muted-foreground">${product.price.toFixed(2)}</p>
      </div>
    </div>
  );
}
