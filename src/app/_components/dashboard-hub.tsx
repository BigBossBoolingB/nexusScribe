'use client';

import { useState, useMemo } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Feather, Eye, Sparkles, Mic, MessageSquare, Heart, Coins, Users, Book } from 'lucide-react';
import { ManuscriptTree } from './writer-mode/manuscript-tree';
import { CopilotSidebar } from './writer-mode/copilot-sidebar';
import { PreviewFeed } from './fan-mode/preview-feed';
import { Polls } from './fan-mode/polls';
import { ChatCircles } from './fan-mode/chat-circles';
import { TipJar } from './fan-mode/tip-jar';
import { useUser, useFirestore, useCollection } from '@/firebase';
import { collection, query, orderBy } from 'firebase/firestore';
import { createDocument, deleteDocument, type UserDocument } from '@/lib/services/documents';
import { useToast } from '@/hooks/use-toast';
import { useRouter } from 'next/navigation';

export function DashboardHub() {
    const [mode, setMode] = useState<'write' | 'watch'>('write');
    const { user } = useUser();
    const firestore = useFirestore();
    const { toast } = useToast();
    const router = useRouter();
    const [isCreating, setIsCreating] = useState(false);

    const documentsQuery = useMemo(() => {
        if (!user) return null;
        return query(collection(firestore, 'users', user.uid, 'documents'), orderBy('createdAt', 'asc'));
    }, [user, firestore]);

    const { data: documentsData, loading: docsLoading, error: docsError } = useCollection(documentsQuery);

    const documents = useMemo(() => {
        return (documentsData as UserDocument[]) || null;
    }, [documentsData]);

    const handleNewDocument = async () => {
        if (!user || !firestore) return;
        setIsCreating(true);
        try {
            const title = `Untitled Chapter ${documents ? documents.length + 1 : 1}`;
            await createDocument(firestore, user.uid, { title });
            toast({ title: "Chapter created", description: `"${title}" has been added.` });
        } catch(e) {
            toast({ variant: "destructive", title: "Error", description: "Could not create a new chapter." });
        } finally {
            setIsCreating(false);
        }
    };

    const handleDeleteDocument = (docId: string) => {
        if (!user || !firestore) return;
        deleteDocument(firestore, user.uid, docId);
        toast({ title: "Chapter Deleted" });
    };

    const handleSelectDocument = (doc: UserDocument) => {
        router.push('/editor');
    };

    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-card p-4 rounded-xl border border-primary/20 shadow-lg shadow-primary/5">
                <div>
                    <h2 className="font-headline text-2xl font-bold flex items-center gap-2">
                        {mode === 'write' ? <Feather className="text-primary" /> : <Eye className="text-accent" />}
                        {mode === 'write' ? 'Writer Mode' : 'Fan Mode'}
                    </h2>
                    <p className="text-sm text-muted-foreground">
                        {mode === 'write' ? 'Manage your manuscript and use AI to craft your story.' : 'Engage with your audience and see how your story is being received.'}
                    </p>
                </div>
                <Tabs value={mode} onValueChange={(v) => setMode(v as any)} className="w-full sm:w-auto">
                    <TabsList className="grid w-full grid-cols-2">
                        <TabsTrigger value="write" className="gap-2">
                            <Feather className="size-4" /> Write
                        </TabsTrigger>
                        <TabsTrigger value="watch" className="gap-2">
                            <Eye className="size-4" /> Watch
                        </TabsTrigger>
                    </TabsList>
                </Tabs>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                {mode === 'write' ? (
                    <>
                        {/* Writer Mode Left: Manuscript Tree */}
                        <Card className="lg:col-span-3 h-[600px] flex flex-col">
                            <CardHeader className="pb-2">
                                <CardTitle className="text-lg flex items-center gap-2">
                                    <Book className="size-5" /> Manuscript
                                </CardTitle>
                            </CardHeader>
                            <ManuscriptTree
                                documents={documents}
                                loading={docsLoading}
                                error={docsError}
                                onSelectDocument={handleSelectDocument}
                                onDeleteDocument={handleDeleteDocument}
                                onNewDocument={handleNewDocument}
                                isCreating={isCreating}
                            />
                        </Card>

                        {/* Writer Mode Center: Quick Write / Stats */}
                        <div className="lg:col-span-5 space-y-6">
                            <Card className="bg-primary/5 border-primary/20">
                                <CardHeader>
                                    <CardTitle className="flex items-center gap-2">
                                        <Mic className="size-5 text-primary" /> Voice Input
                                    </CardTitle>
                                    <CardDescription>Dictate your story. AI will format it for you.</CardDescription>
                                </CardHeader>
                                <CardContent className="flex flex-col items-center justify-center py-8 gap-4">
                                    <div className="size-20 rounded-full bg-primary/20 flex items-center justify-center animate-pulse">
                                        <Mic className="size-10 text-primary" />
                                    </div>
                                    <Button variant="outline">Start Dictation</Button>
                                </CardContent>
                            </Card>

                            <div className="grid grid-cols-2 gap-4">
                                <Card>
                                    <CardContent className="pt-6 text-center">
                                        <p className="text-2xl font-bold">{documents?.length || 0}</p>
                                        <p className="text-xs text-muted-foreground uppercase tracking-wider">Chapters</p>
                                    </CardContent>
                                </Card>
                                <Card>
                                    <CardContent className="pt-6 text-center">
                                        <p className="text-2xl font-bold">1,240</p>
                                        <p className="text-xs text-muted-foreground uppercase tracking-wider">Words Today</p>
                                    </CardContent>
                                </Card>
                            </div>
                        </div>

                        {/* Writer Mode Right: AI Copilot */}
                        <Card className="lg:col-span-4 h-[600px] overflow-auto">
                            <CardContent className="p-6">
                                <CopilotSidebar
                                    selection=""
                                    fullContent=""
                                    disabled={false}
                                    onApplySuggestion={() => {}}
                                />
                            </CardContent>
                        </Card>
                    </>
                ) : (
                    <>
                        {/* Fan Mode Left: Preview Feed */}
                        <div className="lg:col-span-5 space-y-6">
                            <PreviewFeed />
                        </div>

                        {/* Fan Mode Center: Polls & Tips */}
                        <div className="lg:col-span-3 space-y-6">
                            <Polls />
                            <TipJar />
                        </div>

                        {/* Fan Mode Right: Chat */}
                        <div className="lg:col-span-4">
                            <ChatCircles />
                        </div>
                    </>
                )}
            </div>
        </div>
    );
}
