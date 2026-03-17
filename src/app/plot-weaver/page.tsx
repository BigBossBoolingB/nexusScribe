'use client';
import { PlotWeaverClient } from './_components/plot-weaver-client';
import { BrainCircuit } from 'lucide-react';
import { useUser } from '@/firebase';
import { features, hasAccess } from '@/lib/tiers';
import { UpgradeTier } from '@/components/upgrade-tier';
import { Skeleton } from '@/components/ui/skeleton';

const feature = features.find(f => f.id === '/plot-weaver');

export default function PlotWeaverPage() {
  const { user, loading } = useUser();

  if (loading) {
      return (
          <div className="container mx-auto max-w-5xl py-8 space-y-6">
              <Skeleton className="h-24 w-full" />
              <Skeleton className="h-48 w-full" />
          </div>
      )
  }

  const canAccess = hasAccess(user?.subscriptionTier, feature?.tiers || []);

  return (
    <div className="container mx-auto max-w-5xl py-8">
      <header className="mb-8 flex items-start gap-4">
        <span className="flex size-12 items-center justify-center rounded-lg bg-primary/10 text-primary">
            <BrainCircuit className="size-8" />
        </span>
        <div className="flex-1">
          <h1 className="font-headline text-4xl font-bold">Plot Weaver</h1>
          <p className="text-lg text-muted-foreground">
            Generate structured narrative scenarios from a simple idea. Supports 3-Act, Hero's Journey, and more.
          </p>
        </div>
      </header>
      <main>
        {canAccess ? <PlotWeaverClient /> : <UpgradeTier featureTitle={feature?.title || 'Plot Weaver'} />}
      </main>
    </div>
  );
}
