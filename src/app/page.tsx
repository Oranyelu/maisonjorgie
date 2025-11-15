import { Collections } from "@/components/home/collections";
import { FeaturedProducts } from "@/components/home/featured-products";
import { Hero } from "@/components/home/hero";
import { Newsletter } from "@/components/home/newsletter";

export default function Home() {
  return (
    <>
      <Hero />
      <FeaturedProducts />
      <Collections />
      <Newsletter />
    </>
  );
}
