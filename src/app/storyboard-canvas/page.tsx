import { StoryboardCanvasClient } from './_components/storyboard-canvas-client';
import { GalleryHorizontal } from 'lucide-react';

export default function StoryboardCanvasPage() {
  return (
    <div className="container mx-auto max-w-7xl py-8">
      <header className="mb-8 flex items-start gap-4">
        <span className="flex size-12 items-center justify-center rounded-lg bg-primary/10 text-primary">
            <GalleryHorizontal className="size-8" />
        </span>
        <div className="flex-1">
          <h1 className="font-headline text-4xl font-bold">Storyboard Canvas</h1>
          <p className="text-lg text-muted-foreground">
            Visually map out your scenes. Describe the action, and the AI will generate a shot-by-shot storyboard for you.
          </p>
        </div>
      </header>
      <main>
        <StoryboardCanvasClient />
      </main>
    </div>
  );
}
