'use client';

import { useActionState, useTransition } from 'react';
import { useFormStatus } from 'react-dom';
import { generateThematicRewrite } from '../actions';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import { Loader2, Zap, ArrowRight, Sparkles, Save } from 'lucide-react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Separator } from '@/components/ui/separator';
import { useUser, useFirestore } from '@/firebase';
import { useToast } from '@/hooks/use-toast';
import { saveGeneratedContent } from '@/lib/services/collection';

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full sm:w-auto bg-accent text-accent-foreground hover:bg-accent/90">
      {pending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
      Generate Rewrite
    </Button>
  );
}

function SaveButton({ generationData }: { generationData: any }) {
    const [isPending, startTransition] = useTransition();
    const { user } = useUser();
    const firestore = useFirestore();
    const { toast } = useToast();
  
    const handleSave = () => {
      if (!user || !firestore || !generationData) return;
      
      startTransition(() => {
        saveGeneratedContent(firestore, user.uid, {
            sourceTool: 'ThematicRewriter',
            input: generationData.input,
            output: generationData.output,
        });
        toast({
          title: 'Content Saved!',
          description: 'Your thematic rewrite has been saved to your collection.',
        });
      });
    };
  
    if (!user) return null;
  
    return (
      <Button onClick={handleSave} disabled={isPending}>
        {isPending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Save className="mr-2 h-4 w-4" />}
        Save to Collection
      </Button>
    );
}

export function ThemeGeneratorClient() {
  const [state, formAction] = useActionState(generateThematicRewrite, {
    message: '',
    data: null,
  });

  return (
    <div className="grid gap-12">
      <form action={formAction} className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle className="font-headline">Thematic Core</CardTitle>
            <CardDescription>Input your story content and the desired theme to guide the AI's analysis and rewriting process.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-2">
              <Label htmlFor="storyContent">Story Content or Full Manuscript</Label>
              <Textarea
                id="storyContent"
                name="storyContent"
                placeholder="Paste your full book, chapter, or plot outline here to have it rewritten..."
                required
                rows={10}
              />
              {state.issues?.storyContent && <p className="text-sm text-destructive mt-2">{state.issues.storyContent[0]}</p>}
            </div>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div className="grid gap-2">
                <Label htmlFor="desiredTheme">Desired Theme</Label>
                <Input
                    id="desiredTheme"
                    name="desiredTheme"
                    placeholder="e.g., Redemption, The price of power"
                    required
                />
                {state.issues?.desiredTheme && <p className="text-sm text-destructive mt-2">{state.issues.desiredTheme[0]}</p>}
                </div>
                 <div className="grid gap-2">
                    <Label htmlFor="authorStyle">Author Style (Optional)</Label>
                    <Input
                        id="authorStyle"
                        name="authorStyle"
                        placeholder="e.g., Jane Austen, William Gibson"
                    />
                </div>
                <div className="grid gap-2">
                    <Label htmlFor="analysisFocus">Analysis Focus</Label>
                    <Select name="analysisFocus" defaultValue="Cause and Effect">
                        <SelectTrigger>
                        <SelectValue placeholder="Select a focus area" />
                        </SelectTrigger>
                        <SelectContent>
                        <SelectItem value="Cause and Effect">Cause and Effect</SelectItem>
                        <SelectItem value="Vocabulary and Tone">Vocabulary and Tone</SelectItem>
                        <SelectItem value="Plot Structure">Plot Structure</SelectItem>
                        <SelectItem value="World-Building Consistency">World-Building Consistency</SelectItem>
                        </SelectContent>
                    </Select>
                </div>
            </div>
          </CardContent>
        </Card>
        <div className="flex justify-end">
          <SubmitButton />
        </div>
      </form>

      {state.data && (
        <section className="space-y-8">
            <header className="flex justify-between items-start">
                <div>
                    <h2 className="font-headline text-3xl font-bold mb-2">Thematic Analysis & Rewrite</h2>
                    <p className="text-muted-foreground">{state.data.output.thematicSummary}</p>
                </div>
                <SaveButton generationData={state.data} />
            </header>

            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <Sparkles className="size-5 text-primary" />
                        AI Writing Suggestions
                    </CardTitle>
                </CardHeader>
                <CardContent className="flex flex-wrap gap-2">
                    {state.data.output.writingSuggestions.map((suggestion, i) => (
                        <Button key={i} variant="outline" size="sm">{suggestion}</Button>
                    ))}
                </CardContent>
            </Card>

            <div>
                <h3 className="font-headline text-2xl font-bold mb-4">Rewritten Plot Points</h3>
                <div className="space-y-6">
                    {state.data.output.rewrittenPlot.map((point, index) => (
                        <Card key={index} className="overflow-hidden">
                            <CardHeader>
                               <CardTitle className="text-lg font-semibold">Event Rewrite #{index + 1}</CardTitle>
                            </CardHeader>
                            <CardContent className="grid gap-6">
                                <div>
                                    <h4 className="font-semibold text-sm mb-2 text-muted-foreground">Original Event</h4>
                                    <p className="text-sm p-3 rounded-md bg-secondary/30 border">{point.originalEvent}</p>
                                </div>
                                <div className="flex justify-center">
                                    <ArrowRight className="size-5 text-primary rotate-90 sm:rotate-0" />
                                </div>
                                <div>
                                    <h4 className="font-semibold text-sm mb-2 text-muted-foreground">Revised Event</h4>
                                    <p className="text-sm p-3 rounded-md bg-primary/10 border border-primary/50 text-primary-foreground/90">{point.revisedEvent}</p>
                                </div>
                                <Separator />
                                <div>
                                    <h4 className="font-semibold text-sm mb-2 flex items-center gap-2"><Zap className="size-4" /> Justification</h4>
                                    <p className="text-sm text-muted-foreground italic">"{point.justification}"</p>
                                </div>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </div>
        </section>
      )}

      {state.message && !state.data && (
        <Alert variant="destructive">
            <AlertTitle>Error</AlertTitle>
            <AlertDescription>{state.message}</AlertDescription>
        </Alert>
      )}
    </div>
  );
}
