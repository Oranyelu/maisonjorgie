import Link from "next/link";
import Image from "next/image";
import { mockCollections } from "@/lib/data";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { ArrowRight } from "lucide-react";

export function Collections() {
  return (
    <section className="py-24 bg-beige">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="font-headline text-3xl md:text-4xl">Our Collections</h2>
          <p className="mt-2 text-lg text-muted-foreground">Curated selections for every style</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {mockCollections.map((collection, index) => {
            const collectionImage = PlaceHolderImages.find(
              (img) => img.id === collection.image
            );
            return (
              <Link href={`/collections/${collection.handle}`} key={collection.id} className="group relative block animate-fade-in" style={{ animationDelay: `${index * 100}ms`}}>
                <div className="overflow-hidden aspect-[4/5]">
                  {collectionImage && (
                    <Image
                      src={collectionImage.imageUrl}
                      alt={collectionImage.description}
                      width={600}
                      height={750}
                      className="h-full w-full object-cover transition-transform duration-300 ease-in-out group-hover:scale-105"
                      data-ai-hint={collectionImage.imageHint}
                    />
                  )}
                </div>
                <div className="absolute inset-0 bg-black/30" />
                <div className="absolute bottom-6 left-6 right-6">
                  <h3 className="font-headline text-2xl text-white">{collection.title}</h3>
                  <div className="flex items-center mt-2 text-sm font-medium text-white/90 group-hover:text-white transition-colors">
                    Shop Now <ArrowRight className="ml-2 h-4 w-4" />
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
