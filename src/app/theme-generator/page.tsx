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
          <h1 className="font-headline text-4xl font-bold">AI Theme Generator</h1>
          <p className="text-lg text-muted-foreground">
            Analyze and rewrite your narrative to perfectly align with your chosen theme. Strengthen cause and effect, refine your plot, and get actionable writing suggestions.
          </p>
        </div>
      </header>
      <main>
        <ThemeGeneratorClient />
      </main>
    </div>
  );
}
