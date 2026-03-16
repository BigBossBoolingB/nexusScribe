import { NarrativeAnalysisClient } from './_components/narrative-analysis-client';
import { Search } from 'lucide-react';

export default function NarrativeAnalysisPage() {
  return (
    <div className="container mx-auto max-w-5xl py-8">
      <header className="mb-8 flex items-start gap-4">
        <span className="flex size-12 items-center justify-center rounded-lg bg-primary/10 text-primary">
            <Search className="size-8" />
        </span>
        <div className="flex-1">
          <h1 className="font-headline text-4xl font-bold">Narrative Analysis</h1>
          <p className="text-lg text-muted-foreground">
            Get deep structural and stylistic feedback. The AI provides plot rescue suggestions, identifies inconsistencies, flags clichés, and more.
          </p>
        </div>
      </header>
      <main>
        <NarrativeAnalysisClient />
      </main>
    </div>
  );
}
