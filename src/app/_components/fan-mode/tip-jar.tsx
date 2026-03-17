'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Gem, Coins, Heart, Coffee } from 'lucide-react';

const TIP_AMOUNTS = [
    { label: 'Buy a Coffee', amount: '$5', icon: Coffee },
    { label: 'Show Some Love', amount: '$10', icon: Heart },
    { label: 'Epic Support', amount: '$25', icon: Gem },
];

export function TipJar() {
    return (
        <Card className="bg-gradient-to-br from-accent/20 to-background border-accent/30">
            <CardHeader className="pb-2">
                <CardTitle className="text-lg flex items-center gap-2">
                    <Coins className="size-5 text-accent" /> Author Tip Jar
                </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
                <p className="text-sm text-muted-foreground">Support the author and help fund the next chapter!</p>
                <div className="grid gap-2">
                    {TIP_AMOUNTS.map((tip) => (
                        <Button key={tip.label} variant="outline" className="justify-start gap-3 h-12 border-accent/20 hover:bg-accent/10 hover:border-accent/40">
                            <tip.icon className="size-5 text-accent" />
                            <div className="flex-1 text-left">
                                <p className="text-sm font-medium">{tip.label}</p>
                                <p className="text-xs text-muted-foreground">{tip.amount}</p>
                            </div>
                        </Button>
                    ))}
                </div>
            </CardContent>
        </Card>
    );
}
