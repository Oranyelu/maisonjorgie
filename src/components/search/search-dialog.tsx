'use client';

import { Search, Loader2 } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { useState, useTransition, useEffect } from 'react';
import { intelligentProductSearch } from '@/ai/flows/intelligent-product-search';
import Link from 'next/link';
import { useDebounce } from '@/hooks/use-debounce';

const searchSchema = z.object({
  query: z.string(),
});

export function SearchDialog() {
  const [open, setOpen] = useState(false);
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [isPending, startTransition] = useTransition();

  const form = useForm<z.infer<typeof searchSchema>>({
    resolver: zodResolver(searchSchema),
    defaultValues: { query: '' },
  });

  const query = form.watch('query');
  const debouncedQuery = useDebounce(query, 300);

  useEffect(() => {
    if (debouncedQuery) {
      startTransition(async () => {
        const result = await intelligentProductSearch({ query: debouncedQuery });
        setSuggestions(result.suggestedProducts);
      });
    } else {
      setSuggestions([]);
    }
  }, [debouncedQuery]);
  
  useEffect(() => {
    if (open) {
      form.reset();
      setSuggestions([]);
    }
  }, [open, form]);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="ghost" size="icon" className="md:w-auto md:px-3 md:gap-2 text-foreground/80 hover:text-foreground">
          <Search className="h-5 w-5" />
          <span className="hidden md:inline text-sm font-medium">Search</span>
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-xl p-0 gap-0">
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
          <Input
            {...form.register('query')}
            placeholder="e.g., 'a dress for a summer wedding'"
            className="h-14 w-full border-0 bg-transparent pl-12 pr-4 text-base focus-visible:ring-0"
            autoFocus
          />
        </div>
        <div className="p-6 pt-0 border-t min-h-[150px]">
          {isPending && (
            <div className="flex items-center justify-center py-4 h-full">
              <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
            </div>
          )}
          {!isPending && suggestions.length > 0 && (
            <div>
              <h3 className="text-sm font-semibold text-muted-foreground mb-2 pt-4">Suggestions</h3>
              <ul className="space-y-1">
                {suggestions.map((item) => (
                  <li key={item}>
                    <Link
                      href={`/search?q=${encodeURIComponent(item)}`}
                      onClick={() => setOpen(false)}
                      className="block p-2 -mx-2 rounded-md hover:bg-accent"
                    >
                      {item}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
          {!isPending && debouncedQuery && suggestions.length === 0 && (
             <p className="text-sm text-muted-foreground text-center pt-10">No suggestions found.</p>
          )}
           {!isPending && !debouncedQuery && (
             <p className="text-sm text-muted-foreground text-center pt-10">Start typing to find the perfect piece.</p>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
