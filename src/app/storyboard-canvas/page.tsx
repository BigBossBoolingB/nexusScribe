'use client';
import { StoryboardCanvasClient } from './_components/storyboard-canvas-client';
import { GalleryHorizontal, Image } from 'lucide-react';
import { useUser } from '@/firebase';
import { features, hasAccess } from '@/lib/tiers';
import { UpgradeTier } from '@/components/upgrade-tier';
import { Skeleton } from '@/components/ui/skeleton';

const feature = features.find(f => f.id === '/storyboard-canvas');

export default function StoryboardCanvasPage() {
  const { user, loading } = useUser();

  if (loading) {
      return (
          <div className="container mx-auto max-w-7xl py-8 space-y-6">
              <Skeleton className="h-24 w-full" />
              <Skeleton className="h-64 w-full" />
          </div>
      )
  }

  const canAccess = hasAccess(user?.subscriptionTier, feature?.tiers || []);

  return (
    <div className="container mx-auto max-w-7xl py-8">
      <header className="mb-8 flex items-start gap-4">
        <span className="flex size-12 items-center justify-center rounded-lg bg-primary/10 text-primary">
            <GalleryHorizontal className="size-8" />
        </span>
        <div className="flex-1">
          <h1 className="font-headline text-4xl font-bold flex items-center gap-3">
            Storyboard Canvas
            <Image className="size-8 text-muted-foreground/50" />
          </h1>
          <p className="text-lg text-muted-foreground">
            Visually map out your scenes. The AI generates a shot-by-shot storyboard, and can now generate images for each panel.
          </p>
        </div>
      </header>
      <main>
        {canAccess ? <StoryboardCanvasClient /> : <UpgradeTier featureTitle={feature?.title || 'Storyboard Canvas'} />}
      </main>
    </div>
  );
}
