'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { ArrowRight, Lock, LayoutGrid } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { WelcomeGuide } from './_components/welcome-guide';
import { features, hasAccess } from '@/lib/tiers';
import { useUser } from '@/firebase';
import { Badge } from '@/components/ui/badge';
import { DashboardHub } from './_components/dashboard-hub';

export default function DashboardPage() {
  const { user } = useUser();

  return (
    <div className="flex flex-col gap-8">
      <header className="space-y-2">
        <h1 className="font-headline text-4xl font-bold tracking-tight md:text-5xl text-primary">Nexus Scribe Dashboard</h1>
        <p className="text-lg text-muted-foreground">The future of storytelling is here. What will you create today?</p>
      </header>
      <main className="space-y-12">
        <WelcomeGuide />

        <section>
            <DashboardHub />
        </section>

        <section className="space-y-6 pt-8 border-t">
            <div className="flex items-center gap-2">
                <LayoutGrid className="size-6 text-primary" />
                <h2 className="font-headline text-2xl font-bold">Tools & Panels</h2>
            </div>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {features
                .filter((tool) => tool.imageId && tool.id !== '/')
                .map((tool) => {
                const placeholder = PlaceHolderImages.find((p) => p.id === tool.imageId);
                const canAccess = hasAccess(user?.subscriptionTier, tool.tiers);
                const highestTier = tool.tiers.includes('pro') ? 'pro' : tool.tiers.includes('creator') ? 'creator' : 'free';
                const tierIsAboveFree = highestTier !== 'free';

                return (
                <Link key={tool.title} href={canAccess ? tool.href : '/pricing'} className="group flex">
                    <Card className="flex h-full w-full flex-col overflow-hidden transition-all group-hover:-translate-y-1 group-hover:shadow-lg group-hover:shadow-primary/20">
                    <div className="relative h-48 w-full">
                        {placeholder && (
                        <Image
                            src={placeholder.imageUrl}
                            alt={placeholder.description}
                            data-ai-hint={placeholder.imageHint}
                            fill
                            className="object-cover transition-transform group-hover:scale-105"
                        />
                        )}
                        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />
                        {!canAccess && tierIsAboveFree && (
                            <Badge variant="secondary" className="absolute top-2 right-2 shadow-lg bg-accent/90 text-accent-foreground">
                                {highestTier.charAt(0).toUpperCase() + highestTier.slice(1)} Required
                            </Badge>
                        )}
                    </div>
                    <CardHeader className="relative -mt-12 px-6 pt-4">
                        <CardTitle className="font-headline text-2xl flex items-center gap-3">
                            <span className="flex size-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                            <tool.icon className="size-6" />
                            </span>
                            {tool.title}
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="flex-1 px-6">
                        <CardDescription>{tool.description}</CardDescription>
                    </CardContent>
                    <CardFooter className="px-6 pb-6">
                        <Button variant="ghost" className="p-0 text-primary group-hover:underline">
                            {canAccess ? 'Open Tool' : 'Upgrade Plan'}
                            {canAccess ? <ArrowRight className="ml-2 size-4" /> : <Lock className="ml-2 size-4" />}
                        </Button>
                    </CardFooter>
                    </Card>
                </Link>
                );
            })}
            </div>
        </section>
      </main>
    </div>
  );
}
