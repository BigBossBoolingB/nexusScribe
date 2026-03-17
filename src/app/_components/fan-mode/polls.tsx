'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Vote } from 'lucide-react';

const MOCK_POLL = {
    question: "Should the protagonist trust the mysterious stranger?",
    options: [
        { id: 'a', label: 'Yes, they need an ally', votes: 145 },
        { id: 'b', label: 'No, it\'s clearly a trap', votes: 230 },
        { id: 'c', label: 'Keep them close, but be wary', votes: 180 },
    ]
};

export function Polls() {
    const [voted, setVoted] = useState<string | null>(null);
    const totalVotes = MOCK_POLL.options.reduce((acc, opt) => acc + opt.votes, 0) + (voted ? 1 : 0);

    return (
        <Card className="bg-primary/5 border-primary/20">
            <CardHeader className="pb-2">
                <CardTitle className="text-lg flex items-center gap-2">
                    <Vote className="size-5 text-primary" /> Fan-Vote Overlay
                </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
                <p className="font-medium">{MOCK_POLL.question}</p>
                <div className="space-y-3">
                    {MOCK_POLL.options.map((opt) => {
                        const votes = opt.votes + (voted === opt.id ? 1 : 0);
                        const percentage = Math.round((votes / totalVotes) * 100);

                        return (
                            <div key={opt.id} className="space-y-1">
                                <Button
                                    variant={voted === opt.id ? "default" : "outline"}
                                    className="w-full justify-between h-auto py-2 px-3"
                                    onClick={() => setVoted(opt.id)}
                                    disabled={voted !== null}
                                >
                                    <span className="text-left">{opt.label}</span>
                                    {voted && <span className="text-xs">{percentage}%</span>}
                                </Button>
                                {voted && <Progress value={percentage} className="h-1" />}
                            </div>
                        );
                    })}
                </div>
                {voted && <p className="text-xs text-center text-muted-foreground italic">Your vote has been cast!</p>}
            </CardContent>
        </Card>
    );
}
