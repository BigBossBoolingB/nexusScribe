import { BookCoverClient } from './_components/book-cover-client';
import { BookImage } from 'lucide-react';

export default function BookCoverPage() {
  return (
    <div className="container mx-auto max-w-5xl py-8">
      <header className="mb-8 flex items-start gap-4">
        <span className="flex size-12 items-center justify-center rounded-lg bg-primary/10 text-primary">
            <BookImage className="size-8" />
        </span>
        <div className="flex-1">
          <h1 className="font-headline text-4xl font-bold">Book Cover Generator</h1>
          <p className="text-lg text-muted-foreground">
            Design a professional and eye-catching cover for your book using AI.
          </p>
        </div>
      </header>
      <main>
        <BookCoverClient />
      </main>
    </div>
  );
}
