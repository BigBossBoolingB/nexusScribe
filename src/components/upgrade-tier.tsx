import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Lock } from 'lucide-react';
import Link from 'next/link';

export function UpgradeTier({ featureTitle }: { featureTitle: string }) {
  return (
    <div className="flex h-full w-full items-center justify-center p-4">
        <Card className="max-w-md text-center">
            <CardHeader>
                <div className="mx-auto flex size-12 items-center justify-center rounded-full bg-primary/10 text-primary">
                    <Lock className="size-6" />
                </div>
                <CardTitle className="font-headline mt-4">Upgrade Required</CardTitle>
            </CardHeader>
            <CardContent>
                <CardDescription>
                    The "{featureTitle}" feature is not available on your current plan. Please upgrade your subscription to access this and more powerful tools.
                </CardDescription>
            </CardContent>
            <CardFooter>
                <Button asChild className="w-full">
                    <Link href="/pricing">View Pricing</Link>
                </Button>
            </CardFooter>
        </Card>
    </div>
  );
}
