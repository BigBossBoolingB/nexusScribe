'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Send, Users } from 'lucide-react';

const MOCK_MESSAGES = [
    { id: 1, user: 'Reader123', text: 'That plot twist in Ch 13 was insane!', avatar: 'R1' },
    { id: 2, user: 'StoryBuff', text: 'I bet the stranger is actually her brother.', avatar: 'SB' },
    { id: 3, user: 'WordWitch', text: 'The prose in this scene is so beautiful.', avatar: 'WW' },
];

export function ChatCircles() {
    return (
        <Card className="flex flex-col h-[350px]">
            <CardHeader className="py-3 px-4 border-b">
                <CardTitle className="text-sm font-semibold flex items-center gap-2 text-muted-foreground">
                    <Users className="size-4" /> CHAT_CIRCLES_STORY_HUB
                </CardTitle>
            </CardHeader>
            <CardContent className="flex-1 overflow-auto p-4 space-y-4">
                {MOCK_MESSAGES.map((msg) => (
                    <div key={msg.id} className="flex gap-3">
                        <Avatar className="size-8">
                            <AvatarFallback className="text-xs">{msg.avatar}</AvatarFallback>
                        </Avatar>
                        <div className="flex-1">
                            <p className="text-xs font-bold text-primary">{msg.user}</p>
                            <p className="text-sm text-card-foreground/80">{msg.text}</p>
                        </div>
                    </div>
                ))}
            </CardContent>
            <div className="p-3 border-t flex gap-2">
                <Input placeholder="Share your theories..." className="text-sm h-9 bg-secondary/50 border-none focus-visible:ring-1" />
                <Button size="icon" className="size-9 shrink-0">
                    <Send className="size-4" />
                </Button>
            </div>
        </Card>
    );
}
