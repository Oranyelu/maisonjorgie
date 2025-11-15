import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { ArrowRight } from 'lucide-react';

export function Hero() {
  const heroImage = PlaceHolderImages.find((img) => img.id === 'hero-banner-1');

  return (
    <section className="relative h-[70vh] w-full min-h-[400px] md:h-screen md:min-h-[600px] animate-fade-in">
      {heroImage && (
        <Image
          src={heroImage.imageUrl}
          alt={heroImage.description}
          fill
          className="object-cover"
          priority
          data-ai-hint={heroImage.imageHint}
        />
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/20 to-transparent" />
      <div className="absolute inset-0 flex items-end justify-center pb-16 md:pb-24">
        <div className="container mx-auto px-4 text-center text-white">
          <h1 className="font-headline text-4xl md:text-6xl lg:text-7xl font-bold">
            Elegance in Simplicity
          </h1>
          <p className="mt-4 max-w-2xl mx-auto text-lg md:text-xl text-white/90">
            Discover our curated collection of timeless pieces, crafted with passion and precision.
          </p>
          <Button size="lg" asChild className="mt-8">
            <Link href="/shop">
              Shop The Collection <ArrowRight className="ml-2" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
