import { WorldAnvilClient } from './_components/world-anvil-client';
import { Globe } from 'lucide-react';

export default function WorldAnvilPage() {
  return (
    <div className="container mx-auto max-w-7xl py-8">
      <header className="mb-8 flex items-start gap-4">
        <span className="flex size-12 items-center justify-center rounded-lg bg-primary/10 text-primary">
            <Globe className="size-8" />
        </span>
        <div className="flex-1">
          <h1 className="font-headline text-4xl font-bold">World Anvil</h1>
          <p className="text-lg text-muted-foreground">
            Forge entire worlds from the spark of an idea. Generate detailed settings with rich histories, cultures, and geographies.
          </p>
        </div>
      </header>
      <main>
        <WorldAnvilClient />
      </main>
    </div>
  );
}
