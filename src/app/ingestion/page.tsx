'use client';
import { IngestionClient } from './_components/ingestion-client';
import { UploadCloud } from 'lucide-react';
import { useUser } from '@/firebase';
import { features, hasAccess } from '@/lib/tiers';
import { UpgradeTier } from '@/components/upgrade-tier';
import { Skeleton } from '@/components/ui/skeleton';

const feature = features.find(f => f.id === '/ingestion');

export default function IngestionPage() {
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
            <UploadCloud className="size-8" />
        </span>
        <div className="flex-1">
          <h1 className="font-headline text-4xl font-bold">Content Ingestion</h1>
          <p className="text-lg text-muted-foreground">
            Upload notes, research, images, or even voice memos. The AI will extract, index, and tag key elements for you.
          </p>
        </div>
      </header>
      <main>
        {canAccess ? <IngestionClient /> : <UpgradeTier featureTitle={feature?.title || 'Content Ingestion'} />}
      </main>
    </div>
  );
}
