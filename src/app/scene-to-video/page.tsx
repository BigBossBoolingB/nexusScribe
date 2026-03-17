import { SceneToVideoClient } from './_components/scene-to-video-client';
import { Video } from 'lucide-react';

export default function SceneToVideoPage() {
  return (
    <div className="container mx-auto max-w-5xl py-8">
      <header className="mb-8 flex items-start gap-4">
        <span className="flex size-12 items-center justify-center rounded-lg bg-primary/10 text-primary">
            <Video className="size-8" />
        </span>
        <div className="flex-1">
          <h1 className="font-headline text-4xl font-bold">Scene to Video Generator</h1>
          <p className="text-lg text-muted-foreground">
            Bring your scenes to life. Describe a scene and let the AI generate a short video clip.
          </p>
        </div>
      </header>
      <main>
        <SceneToVideoClient />
      </main>
    </div>
  );
}
