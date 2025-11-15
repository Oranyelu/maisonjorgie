import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function Newsletter() {
  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-xl mx-auto text-center">
          <h2 className="font-headline text-3xl md:text-4xl">Join The Club</h2>
          <p className="mt-2 text-lg text-muted-foreground">
            Sign up for our newsletter to receive exclusive offers, new collection announcements, and style inspiration.
          </p>
          <form className="mt-8 flex max-w-md mx-auto gap-2">
            <Input type="email" placeholder="Enter your email address" className="text-base" />
            <Button type="submit" size="lg">Subscribe</Button>
          </form>
        </div>
      </div>
    </section>
  );
}
