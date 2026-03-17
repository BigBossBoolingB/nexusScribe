'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Play, Clock, Heart } from 'lucide-react';

const MOCK_DROPS = [
    { id: 1, title: 'Chapter 14: The Whispering Woods', author: 'Elena Vance', time: '2 hours ago', likes: 124, status: 'New' },
    { id: 2, title: 'Character Sketch: Malakor the Grey', author: 'Elena Vance', time: 'Yesterday', likes: 89, status: 'Archived' },
    { id: 3, title: 'The Great Gate (Concept Art)', author: 'Elena Vance', time: '2 days ago', likes: 215, status: 'Archived' },
];

export function PreviewFeed() {
    return (
        <div className="space-y-4">
            <div className="flex items-center justify-between">
                <h3 className="font-headline text-xl font-bold">Preview Drops</h3>
                <Badge variant="outline" className="text-primary border-primary">Live</Badge>
            </div>
            <div className="grid gap-4">
                {MOCK_DROPS.map((drop) => (
                    <Card key={drop.id} className="overflow-hidden bg-secondary/30 border-none hover:bg-secondary/50 transition-colors">
                        <CardHeader className="p-4 pb-2">
                            <div className="flex justify-between items-start">
                                <div>
                                    <CardTitle className="text-lg">{drop.title}</CardTitle>
                                    <CardDescription>{drop.author} • {drop.time}</CardDescription>
                                </div>
                                {drop.status === 'New' && <Badge className="bg-primary text-primary-foreground">NEW</Badge>}
                            </div>
                        </CardHeader>
                        <CardContent className="p-4 pt-0 flex justify-between items-center">
                            <div className="flex items-center gap-4 text-sm text-muted-foreground">
                                <span className="flex items-center gap-1"><Heart className="size-4 text-primary" /> {drop.likes}</span>
                                <span className="flex items-center gap-1"><Clock className="size-4" /> 5 min read</span>
                            </div>
                            <Button size="sm" variant="ghost" className="text-primary hover:text-primary hover:bg-primary/10">
                                <Play className="size-4 mr-1" /> Read
                            </Button>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </div>
    );
}
