import { ThemeGeneratorClient } from './_components/theme-generator-client';
import { Layers } from 'lucide-react';

export default function ThemeGeneratorPage() {
  return (
    <div className="container mx-auto max-w-7xl py-8">
      <header className="mb-8 flex items-start gap-4">
        <span className="flex size-12 items-center justify-center rounded-lg bg-primary/10 text-primary">
            <Layers className="size-8" />
        </span>
        <div className="flex-1">
          <h1 className="font-headline text-4xl font-bold">Thematic Rewriter</h1>
          <p className="text-lg text-muted-foreground">
            Rewrite entire books or chapters in the style of your favorite author, strengthen plot points, and align your narrative with a core theme.
          </p>
        </div>
      </header>
      <main>
        <ThemeGeneratorClient />
      </main>
    </div>
  );
}
