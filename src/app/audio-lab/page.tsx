import { AudioLabClient } from './_components/audio-lab-client';
import { AudioLines } from 'lucide-react';

export default function AudioLabPage() {
  return (
    <div className="container mx-auto max-w-5xl py-8">
      <header className="mb-8 flex items-start gap-4">
        <span className="flex size-12 items-center justify-center rounded-lg bg-primary/10 text-primary">
            <AudioLines className="size-8" />
        </span>
        <div className="flex-1">
          <h1 className="font-headline text-4xl font-bold">Audio Lab</h1>
          <p className="text-lg text-muted-foreground">
            Generate high-quality speech from text to hear character dialogues or create audiobook snippets.
          </p>
        </div>
      </header>
      <main>
        <AudioLabClient />
      </main>
    </div>
  );
}
