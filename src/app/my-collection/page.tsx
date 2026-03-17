import { MyCollectionClient } from './_components/my-collection-client';
import { Library } from 'lucide-react';

export default function MyCollectionPage() {
  return (
    <div className="container mx-auto max-w-7xl py-8">
      <header className="mb-8 flex items-start gap-4">
        <span className="flex size-12 items-center justify-center rounded-lg bg-primary/10 text-primary">
            <Library className="size-8" />
        </span>
        <div className="flex-1">
          <h1 className="font-headline text-4xl font-bold">My Collection</h1>
          <p className="text-lg text-muted-foreground">
            A repository of your saved AI-generated content and personal documents.
          </p>
        </div>
      </header>
      <main>
        <MyCollectionClient />
      </main>
    </div>
  );
}
