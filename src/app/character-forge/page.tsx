import { CharacterForgeClient } from './_components/character-forge-client';
import { Wand2 } from 'lucide-react';

export default function CharacterForgePage() {
  return (
    <div className="container mx-auto max-w-5xl py-8">
      <header className="mb-8 flex items-start gap-4">
        <span className="flex size-12 items-center justify-center rounded-lg bg-primary/10 text-primary">
            <Wand2 className="size-8" />
        </span>
        <div className="flex-1">
          <h1 className="font-headline text-4xl font-bold">Character Forge</h1>
          <p className="text-lg text-muted-foreground">
            Breathe life into your story with context-aware characters, complete with detailed backstories and relationship graphs.
          </p>
        </div>
      </header>
      <main>
        <CharacterForgeClient />
      </main>
    </div>
  );
}
