import { CharacterForgeClient } from './_components/character-forge-client';
import { Wand2, Camera } from 'lucide-react';

export default function CharacterForgePage() {
  return (
    <div className="container mx-auto max-w-5xl py-8">
      <header className="mb-8 flex items-start gap-4">
        <span className="flex size-12 items-center justify-center rounded-lg bg-primary/10 text-primary">
            <Wand2 className="size-8" />
        </span>
        <div className="flex-1">
          <h1 className="font-headline text-4xl font-bold flex items-center gap-3">
            Character Forge
            <Camera className="size-8 text-muted-foreground/50" />
          </h1>
          <p className="text-lg text-muted-foreground">
            Breathe life into your story with context-aware characters, complete with detailed backstories, relationship graphs, and now AI-generated portraits.
          </p>
        </div>
      </header>
      <main>
        <CharacterForgeClient />
      </main>
    </div>
  );
}
