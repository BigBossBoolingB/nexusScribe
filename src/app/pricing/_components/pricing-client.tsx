'use client';

import { useTransition } from 'react';
import { tiers, type Tier } from '@/lib/tiers';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { CheckCircle2, Loader2 } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useUser } from '@/firebase';
import { useToast } from '@/hooks/use-toast';
import { updateUserTier } from '../actions';

export function PricingClient() {
  const { user, loading: userLoading } = useUser();
  const [isPending, startTransition] = useTransition();
  const { toast } = useToast();
  
  const handleUpgrade = (tier: Tier) => {
    if (!user) {
        toast({ variant: 'destructive', title: 'You must be logged in to upgrade.'});
        return;
    }
    startTransition(async () => {
        const result = await updateUserTier(user.uid, tier);
        if (result.success) {
            toast({ title: 'Upgrade Successful!', description: result.message });
        } else {
            toast({ variant: 'destructive', title: 'Upgrade Failed', description: result.message });
        }
    });
  }

  const currentTier = user?.subscriptionTier;

  return (
    <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
        {Object.entries(tiers).map(([tierId, tierData]) => {
            const isCurrent = currentTier === tierId;
            const isPro = tierId === 'pro';
            return (
                <Card key={tierId} className={cn(
                    "flex flex-col",
                    isCurrent && "border-primary ring-2 ring-primary",
                    isPro && "border-accent-foreground"
                )}>
                    <CardHeader className={cn(isPro && "bg-accent/20")}>
                        <CardTitle className="font-headline text-3xl">{tierData.name}</CardTitle>
                        <CardDescription>{tierData.price}/month</CardDescription>
                    </CardHeader>
                    <CardContent className="flex-1 space-y-4">
                        <p className="text-sm">{tierData.description}</p>
                        <ul className="space-y-2">
                            {tierData.features.map((feature, i) => (
                                <li key={i} className="flex items-start gap-2 text-sm">
                                    <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-green-500" />
                                    <span>{feature}</span>
                                </li>
                            ))}
                        </ul>
                    </CardContent>
                    <CardFooter>
                        <Button 
                            className="w-full" 
                            variant={isPro ? 'default' : 'secondary'}
                            disabled={isPending || isCurrent || userLoading}
                            onClick={() => handleUpgrade(tierId as Tier)}
                        >
                            {isPending && <Loader2 className="mr-2 size-4 animate-spin" />}
                            {isCurrent ? "Current Plan" : "Upgrade"}
                        </Button>
                    </CardFooter>
                </Card>
            )
        })}
    </div>
  );
}
