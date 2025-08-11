"use client";

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { Package2, Search, ShoppingCart, User, Menu } from 'lucide-react';
import { categories } from '@/lib/data';
import { cn } from '@/lib/utils';
import { useCart } from '@/hooks/use-cart.tsx';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Sheet, SheetContent, SheetTrigger } from './ui/sheet';
import React, { useState } from 'react';

export default function Header() {
  const pathname = usePathname();
  const { itemCount } = useCart();
  const router = useRouter();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleSearch = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const searchQuery = formData.get('search') as string;
    if (searchQuery.trim()) {
      router.push(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
    }
  };
  
  const navLinks = categories.map(category => (
    <Link
      key={category.slug}
      href={`/category/${category.slug}`}
      onClick={() => setMobileMenuOpen(false)}
      className={cn(
        'text-sm font-medium transition-colors hover:text-primary',
        pathname === `/category/${category.slug}`
          ? 'text-primary font-bold'
          : 'text-muted-foreground'
      )}
    >
      {category.name}
    </Link>
  ));

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <div className="flex items-center gap-6">
          <Link href="/" className="flex items-center gap-2">
            <Package2 className="h-6 w-6 text-primary" />
            <span className="font-headline text-2xl font-bold">TulisHub</span>
          </Link>
          <nav className="hidden items-center gap-4 lg:flex">
            {navLinks}
             <Link
              href="/writing-assistant"
              className={cn(
                'text-sm font-medium transition-colors hover:text-primary',
                pathname === '/writing-assistant'
                  ? 'text-primary font-bold'
                  : 'text-muted-foreground'
              )}
            >
              AI Assistant
            </Link>
          </nav>
        </div>

        <div className="flex items-center gap-4">
          <form onSubmit={handleSearch} className="hidden md:block">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                type="search"
                name="search"
                placeholder="Search products..."
                className="w-full rounded-lg bg-background pl-9 md:w-[200px] lg:w-[300px]"
              />
            </div>
          </form>
          <Button asChild variant="ghost" size="icon">
            <Link href="/login">
              <User className="h-5 w-5" />
              <span className="sr-only">Login</span>
            </Link>
          </Button>
          <Button asChild variant="ghost" size="icon" className="relative">
            <Link href="/cart">
              <ShoppingCart className="h-5 w-5" />
              {itemCount > 0 && (
                <span className="absolute -right-2 -top-2 flex h-5 w-5 items-center justify-center rounded-full bg-accent text-xs font-bold text-accent-foreground">
                  {itemCount}
                </span>
              )}
              <span className="sr-only">Shopping Cart</span>
            </Link>
          </Button>
          <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="lg:hidden">
                <Menu className="h-6 w-6" />
                <span className="sr-only">Toggle navigation menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="left">
              <nav className="grid gap-6 text-lg font-medium pt-8">
                 <Link
                    href="/"
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center gap-2 text-lg font-semibold"
                >
                    <Package2 className="h-6 w-6 text-primary" />
                    <span className="sr-only">TulisHub</span>
                </Link>
                {navLinks}
                <Link
                  href="/writing-assistant"
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-muted-foreground transition-colors hover:text-primary"
                >
                  AI Assistant
                </Link>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
