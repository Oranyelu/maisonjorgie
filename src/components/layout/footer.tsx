import { Logo } from "@/components/ui/logo";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Github, Twitter, Instagram } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-beige text-card-foreground border-t">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 py-16">
          <div className="space-y-4 md:col-span-2 lg:col-span-1">
            <Logo />
            <p className="text-sm text-muted-foreground">Elegance in Simplicity.</p>
            <div className="flex space-x-4 pt-2">
              <Link href="#" className="text-muted-foreground hover:text-foreground"><Twitter size={20}/></Link>
              <Link href="#" className="text-muted-foreground hover:text-foreground"><Instagram size={20}/></Link>
              <Link href="#" className="text-muted-foreground hover:text-foreground"><Github size={20}/></Link>
            </div>
          </div>

          <div>
            <h3 className="font-headline text-lg">Shop</h3>
            <ul className="mt-4 space-y-2 text-sm">
              <li><Link href="/collections/women" className="text-muted-foreground hover:text-foreground">Women</Link></li>
              <li><Link href="/collections/men" className="text-muted-foreground hover:text-foreground">Men</Link></li>
              <li><Link href="/new-arrivals" className="text-muted-foreground hover:text-foreground">New Arrivals</Link></li>
              <li><Link href="/shop" className="text-muted-foreground hover:text-foreground">All Products</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-headline text-lg">Company</h3>
            <ul className="mt-4 space-y-2 text-sm">
              <li><Link href="/about" className="text-muted-foreground hover:text-foreground">About Us</Link></li>
              <li><Link href="/contact" className="text-muted-foreground hover:text-foreground">Contact</Link></li>
              <li><Link href="/journal" className="text-muted-foreground hover:text-foreground">Journal</Link></li>
              <li><Link href="/privacy-policy" className="text-muted-foreground hover:text-foreground">Privacy Policy</Link></li>
            </ul>
          </div>
          
          <div>
            <h3 className="font-headline text-lg">Join Our Newsletter</h3>
            <p className="mt-4 text-sm text-muted-foreground">Be the first to know about new collections and exclusive offers.</p>
            <form className="mt-4 flex gap-2">
              <Input type="email" placeholder="Your email" className="bg-background" />
              <Button type="submit">Subscribe</Button>
            </form>
          </div>
        </div>
        <div className="py-8 border-t border-black/10">
          <p className="text-center text-sm text-muted-foreground">&copy; {new Date().getFullYear()} Maison Jorgie. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
