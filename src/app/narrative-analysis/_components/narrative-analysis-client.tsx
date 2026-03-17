'use client';

import { useFormStatus } from 'react-dom';
import { useActionState } from 'react';
import { analyzeNarrative } from '../actions';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Loader2, Zap, AlertTriangle, Recycle, PenTool, BarChart, BookDown } from 'lucide-react';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { useState, useMemo } from 'react';
import { useUser, useFirestore, useCollection } from '@/firebase';
import { collection, query, orderBy } from 'firebase/firestore';
import { Skeleton } from '@/components/ui/skeleton';

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full sm:w-auto bg-accent text-accent-foreground hover:bg-accent/90">
      {pending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
      Analyze Content
    </Button>
  );
}

function ManuscriptLoader({ onContentLoad }: { onContentLoad: (content: string) => void }) {
    const { user } = useUser();
    const firestore = useFirestore();

    const documentsQuery = useMemo(() => {
        if (!user) return null;
        return query(collection(firestore, 'users', user.uid, 'documents'), orderBy('createdAt', 'asc'));
    }, [user, firestore]);

    const { data: documents, loading: docsLoading, error: docsError } = useCollection(documentsQuery);

    const handleLoadFullManuscript = () => {
        if (!documents || documents.length === 0) return;
        const fullContent = documents.map(doc => 
            `# ${doc.title}\n\n${doc.content}`
        ).join('\n\n---\n\n');
        onContentLoad(fullContent);
    };

    if (!user) {
        return null; // Don't show loader if not logged in
    }

    return (
        <Card>
            <CardHeader>
                <CardTitle className="font-headline flex items-center gap-2"><BookDown className="size-5" />Load from Manuscript</CardTitle>
                <CardDescription>Analyze content directly from your editor.</CardDescription>
            </CardHeader>
            <CardContent>
                {docsLoading && (
                  <div className="space-y-2">
                    <Skeleton className="h-8 w-full" />
                    <Skeleton className="h-6 w-3/4" />
                  </div>
                )}
                {docsError && <p className="text-sm text-destructive">Error loading manuscript.</p>}
                {documents && (
                    <div className="space-y-4">
                        <Button onClick={handleLoadFullManuscript} disabled={documents.length === 0} className="w-full sm:w-auto">
                            Load Full Manuscript
                        </Button>
                        <Accordion type="single" collapsible className="w-full">
                            <AccordionItem value="chapters">
                                <AccordionTrigger>Or load a single chapter</AccordionTrigger>
                                <AccordionContent>
                                    <div className="space-y-2 pt-2">
                                        {documents.length > 0 ? documents.map(doc => (
                                            <div key={doc.id} className="flex justify-between items-center rounded-md p-2 hover:bg-secondary">
                                                <span className="text-sm font-medium">{doc.title}</span>
                                                <Button variant="ghost" size="sm" onClick={() => onContentLoad(doc.content)}>Load</Button>
                                            </div>
                                        )) : (
                                          <p className="text-sm text-muted-foreground text-center p-4">Your manuscript is empty. Go to the Editor to start writing.</p>
                                        )}
                                    </div>
                                </AccordionContent>
                            </AccordionItem>
                        </Accordion>
                    </div>
                )}
            </CardContent>
        </Card>
    );
}

export function NarrativeAnalysisClient() {
  const [state, formAction] = useActionState(analyzeNarrative, {
    message: '',
    data: null,
  });
  const [manuscriptContent, setManuscriptContent] = useState('');

  return (
    <div className="grid gap-12">
      <div className="space-y-6">
        <form action={formAction} className="space-y-6">
            <Card>
                <CardHeader>
                    <CardTitle className="font-headline">Manuscript Input</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="grid gap-2">
                        <Label htmlFor="manuscriptContent">Paste your manuscript content here, or load from your manuscript below.</Label>
                        <Textarea
                            id="manuscriptContent"
                            name="manuscriptContent"
                            placeholder="The story begins on a dark and stormy night..."
                            required
                            rows={15}
                            value={manuscriptContent}
                            onChange={(e) => setManuscriptContent(e.target.value)}
                        />
                        {state.issues && <p className="text-sm text-destructive mt-2">{state.issues[0]}</p>}
                    </div>
                </CardContent>
            </Card>
            <div className="flex justify-end">
              <SubmitButton />
            </div>
        </form>

        <ManuscriptLoader onContentLoad={setManuscriptContent} />
      </div>

      {state.data && (
        <section>
          <h2 className="font-headline text-3xl font-bold mb-6">Analysis Report</h2>
          <Card>
            <CardContent className="p-6 grid gap-4">
                <Accordion type="multiple" className="w-full space-y-4" defaultValue={['structural', 'stylistic']}>
                    <AccordionItem value="structural" className="rounded-lg border bg-secondary/30 px-4">
                        <AccordionTrigger className="py-4 text-lg font-headline hover:no-underline">
                            <div className="flex items-center gap-2"><BarChart className="size-5 text-primary"/>Structural Analysis</div>
                        </AccordionTrigger>
                        <AccordionContent className="prose prose-sm dark:prose-invert pb-4">{state.data.structuralAnalysis}</AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="stylistic" className="rounded-lg border bg-secondary/30 px-4">
                        <AccordionTrigger className="py-4 text-lg font-headline hover:no-underline">
                            <div className="flex items-center gap-2"><PenTool className="size-5 text-primary"/>Stylistic Analysis</div>
                        </AccordionTrigger>
                        <AccordionContent className="prose prose-sm dark:prose-invert pb-4">{state.data.stylisticAnalysis}</AccordionContent>
                    </AccordionItem>
                </Accordion>

                <div className="grid md:grid-cols-3 gap-6 pt-4">
                    <div className="space-y-3">
                        <h3 className="font-headline text-lg flex items-center gap-2"><Zap className="size-5 text-primary" /> Plot Rescue Suggestions</h3>
                        <ul className="list-disc space-y-2 pl-5 text-sm">
                            {state.data.plotRescueSuggestions.map((item, i) => <li key={i}>{item}</li>)}
                        </ul>
                    </div>
                     <div className="space-y-3">
                        <h3 className="font-headline text-lg flex items-center gap-2"><AlertTriangle className="size-5 text-primary" /> Inconsistencies</h3>
                        <ul className="list-disc space-y-2 pl-5 text-sm">
                            {state.data.inconsistencies.map((item, i) => <li key={i}>{item}</li>)}
                        </ul>
                    </div>
                     <div className="space-y-3">
                        <h3 className="font-headline text-lg flex items-center gap-2"><Recycle className="size-5 text-primary" /> Clichés</h3>
                        <ul className="list-disc space-y-2 pl-5 text-sm">
                            {state.data.cliches.map((item, i) => <li key={i}>{item}</li>)}
                        </ul>
                    </div>
                </div>
            </CardContent>
          </Card>
        </section>
      )}

       {state.message && !state.data && (
        <div className="flex items-center justify-center rounded-lg border border-destructive/50 bg-destructive/10 p-4 text-destructive">
          <p>{state.message}</p>
        </div>
       )}
    </div>
  );
}
