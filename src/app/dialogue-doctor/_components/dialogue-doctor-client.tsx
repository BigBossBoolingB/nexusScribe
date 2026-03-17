'use client';

import { useActionState } from 'react';
import { useFormStatus } from 'react-dom';
import { analyzeDialogue } from '../actions';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Loader2, Sparkles, MessageSquareQuote, Forward, FileCheck } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Separator } from '@/components/ui/separator';

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full sm:w-auto bg-accent text-accent-foreground hover:bg-accent/90">
      {pending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Sparkles className="mr-2 h-4 w-4" />}
      Analyze Dialogue
    </Button>
  );
}

export function DialogueDoctorClient() {
  const [state, formAction] = useActionState(analyzeDialogue, {
    message: '',
    data: null,
  });

  return (
    <div className="grid gap-12">
      <form action={formAction} className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle className="font-headline">Dialogue Input</CardTitle>
            <CardDescription>Paste your scene and define the characters involved. The AI will provide feedback to improve it.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
             <div className="grid gap-2">
                <Label htmlFor="characters">Characters</Label>
                <Textarea
                    id="characters"
                    name="characters"
                    placeholder='{ "name": "Captain Eva", "personality": "Cynical veteran, hides a heart of gold." },\n{ "name": "Rookie Ben", "personality": "Idealistic and by-the-book." }'
                    required
                    rows={4}
                    className="font-mono text-xs"
                />
                 {state.issues?.characters && <p className="text-sm text-destructive">{state.issues.characters[0]}</p>}
                <p className="text-xs text-muted-foreground">
                    Provide character details as a list of comma-separated JSON objects.
                </p>
             </div>
            <div className="grid gap-2">
              <Label htmlFor="sceneContent">Dialogue Scene</Label>
              <Textarea
                id="sceneContent"
                name="sceneContent"
                placeholder="EVA: Another false alarm, kid. Told you.
BEN: But the readings were off the charts! It had to be something."
                required
                rows={10}
              />
               {state.issues?.sceneContent && <p className="text-sm text-destructive">{state.issues.sceneContent[0]}</p>}
            </div>
          </CardContent>
        </Card>
        <div className="flex justify-end">
          <SubmitButton />
        </div>
      </form>

      {state.data && (
        <section className="space-y-8">
            <header>
                <h2 className="font-headline text-3xl font-bold mb-2">Dialogue Analysis Report</h2>
            </header>

            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2"><FileCheck className="size-5 text-primary" /> Overall Feedback</CardTitle>
                </CardHeader>
                <CardContent className="prose prose-sm dark:prose-invert">
                    <p>{state.data.output.overallFeedback}</p>
                </CardContent>
            </Card>

             <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2"><Forward className="size-5 text-primary" /> Pacing Analysis</CardTitle>
                </CardHeader>
                <CardContent className="prose prose-sm dark:prose-invert">
                    <p>{state.data.output.pacingAnalysis}</p>
                </CardContent>
            </Card>

            <div>
                <h3 className="font-headline text-2xl font-bold mb-4 flex items-center gap-2">
                    <MessageSquareQuote className="size-6 text-primary" /> Line-by-Line Suggestions
                </h3>
                <div className="space-y-6">
                    {state.data.output.lineSuggestions.map((suggestion, index) => (
                        <Card key={index} className="overflow-hidden bg-card/50">
                            <CardContent className="p-6 grid gap-4">
                                <div>
                                    <h4 className="font-semibold text-sm mb-2 text-muted-foreground">Original Line (~{suggestion.lineNumber})</h4>
                                    <blockquote className="text-sm p-3 rounded-md bg-secondary/30 border italic">"{suggestion.originalLine}"</blockquote>
                                </div>
                                
                                <div>
                                    <h4 className="font-semibold text-sm mb-2 text-primary">Suggested Rewrite</h4>
                                    <blockquote className="text-sm p-3 rounded-md bg-primary/10 border border-primary/50 text-primary-foreground/90 italic">"{suggestion.suggestedRewrite}"</blockquote>
                                </div>

                                <Separator />
                                
                                <div>
                                    <h4 className="font-semibold text-sm mb-2 flex items-center gap-2"><Sparkles className="size-4" /> Justification</h4>
                                    <p className="text-sm text-muted-foreground">{suggestion.justification}</p>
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
