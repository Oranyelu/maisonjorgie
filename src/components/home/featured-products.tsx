import Link from "next/link";
import { mockProducts } from "@/lib/data";
import { ProductCard } from "@/components/products/product-card";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export function FeaturedProducts() {
  const featured = mockProducts.filter((p) => p.isFeatured).slice(0, 4);

  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="font-headline text-3xl md:text-4xl">Featured Pieces</h2>
          <p className="mt-2 text-lg text-muted-foreground">Handpicked for the modern wardrobe</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-12">
          {featured.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
        <div className="text-center mt-16">
          <Button variant="outline" asChild size="lg">
            <Link href="/shop">View All Products <ArrowRight className="ml-2" /></Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
