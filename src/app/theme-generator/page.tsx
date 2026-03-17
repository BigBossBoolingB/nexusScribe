'use client';
import { ThemeGeneratorClient } from './_components/theme-generator-client';
import { Layers } from 'lucide-react';
import { useUser } from '@/firebase';
import { features, hasAccess } from '@/lib/tiers';
import { UpgradeTier } from '@/components/upgrade-tier';
import { Skeleton } from '@/components/ui/skeleton';

const feature = features.find(f => f.id === '/theme-generator');

export default function ThemeGeneratorPage() {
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
            <Layers className="size-8" />
        </span>
        <div className="flex-1">
          <h1 className="font-headline text-4xl font-bold">Thematic Rewriter</h1>
          <p className="text-lg text-muted-foreground">
            Rewrite entire books or chapters in the style of your favorite author, strengthen plot points, and align your narrative with a core theme.
          </p>
        </div>
      </header>
      <main>
        {canAccess ? <ThemeGeneratorClient /> : <UpgradeTier featureTitle={feature?.title || 'Thematic Rewriter'} />}
      </main>
    </div>
  );
}
