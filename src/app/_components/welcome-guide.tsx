'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Feather, Wand2, Library, X } from 'lucide-react';

export function WelcomeGuide() {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const hasDismissed = localStorage.getItem('nexus-scribe-welcome-dismissed');
        if (!hasDismissed) {
            setIsVisible(true);
        }
    }, []);

    const handleDismiss = () => {
        localStorage.setItem('nexus-scribe-welcome-dismissed', 'true');
        setIsVisible(false);
    };

    if (!isVisible) {
        return null;
    }

    return (
        <Card className="relative mb-8 bg-gradient-to-br from-primary/10 to-background">
            <Button variant="ghost" size="icon" className="absolute top-4 right-4 h-6 w-6" onClick={handleDismiss}>
                <X className="h-4 w-4" />
                <span className="sr-only">Dismiss</span>
            </Button>
            <CardHeader>
                <CardTitle className="font-headline text-2xl">Welcome to Nexus Scribe!</CardTitle>
                <CardDescription>Here’s a quick guide to get you started on your storytelling journey.</CardDescription>
            </CardHeader>
            <CardContent>
                <div className="grid gap-6 sm:grid-cols-3">
                    <div className="flex flex-col items-center text-center gap-2">
                        <div className="flex size-12 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                            <Feather className="size-6" />
                        </div>
                        <h3 className="font-semibold">1. Start Writing</h3>
                        <p className="text-sm text-muted-foreground">
                            Jump into the <span className="font-semibold text-primary">Editor</span> to begin your manuscript. The AI Co-pilot is there to help you every step of the way.
                        </p>
                    </div>
                    <div className="flex flex-col items-center text-center gap-2">
                        <div className="flex size-12 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                            <Wand2 className="size-6" />
                        </div>
                        <h3 className="font-semibold">2. Use AI Tools</h3>
                        <p className="text-sm text-muted-foreground">
                           Feeling stuck? Use tools like <span className="font-semibold text-primary">Character Forge</span> or <span className="font-semibold text-primary">Plot Weaver</span> to generate ideas.
                        </p>
                    </div>
                    <div className="flex flex-col items-center text-center gap-2">
                         <div className="flex size-12 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                            <Library className="size-6" />
                        </div>
                        <h3 className="font-semibold">3. Save Your Creations</h3>
                        <p className="text-sm text-muted-foreground">
                            Every AI generation can be saved. Find all your saved content in <span className="font-semibold text-primary">My Collection</span>.
                        </p>
                    </div>
                </div>
            </CardContent>
        </Card>
    );
}
