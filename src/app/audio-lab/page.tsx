'use client';
import { AudioLabClient } from './_components/audio-lab-client';
import { AudioLines } from 'lucide-react';
import { useUser } from '@/firebase';
import { features, hasAccess } from '@/lib/tiers';
import { UpgradeTier } from '@/components/upgrade-tier';
import { Skeleton } from '@/components/ui/skeleton';

const feature = features.find(f => f.id === '/audio-lab');

export default function AudioLabPage() {
  const { user, loading } = useUser();

  if (loading) {
      return (
          <div className="container mx-auto max-w-5xl py-8 space-y-6">
              <Skeleton className="h-24 w-full" />
              <Skeleton className="h-48 w-full" />
              <Skeleton className="h-32 w-full" />
          </div>
      )
  }

  const canAccess = hasAccess(user?.subscriptionTier, feature?.tiers || []);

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
        {canAccess ? <AudioLabClient /> : <UpgradeTier featureTitle={feature?.title || 'Audio Lab'} />}
      </main>
    </div>
  );
}
