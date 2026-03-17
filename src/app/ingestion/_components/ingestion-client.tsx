'use client';

import { useFormStatus } from 'react-dom';
import { useActionState } from 'react';
import { ingestAndTagContent } from '../actions';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import { Loader2, FileText, Users, VenetianMask, Tags, Lightbulb } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { useState, useRef } from 'react';

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full sm:w-auto bg-accent text-accent-foreground hover:bg-accent/90">
      {pending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
      Ingest and Analyze
    </Button>
  );
}

export function IngestionClient() {
  const [state, formAction] = useActionState(ingestAndTagContent, {
    message: '',
    data: null,
  });
  const [fileName, setFileName] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setFileName(file.name);
    } else {
        setFileName('');
    }
  };

  return (
    <div className="grid gap-12">
      <form action={formAction} className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle className="font-headline">Upload Your Content</CardTitle>
            <CardDescription>Supports text, images (PNG, JPG), PDF, and audio (MP3, WAV).</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-2">
                <Label htmlFor="mediaDataUri">File</Label>
                <Input
                    id="mediaDataUri"
                    name="mediaDataUri"
                    type="file"
                    required
                    ref={fileInputRef}
                    onChange={handleFileChange}
                    className="file:text-foreground"
                />
                 {state.issues && <p className="text-sm text-destructive">{state.issues[0]}</p>}
            </div>
            <div className="grid gap-2">
              <Label htmlFor="description">Description (Optional)</Label>
              <Textarea
                id="description"
                name="description"
                placeholder="Provide some context for the file, e.g., 'Chapter 3 draft', 'Character idea sketch'..."
                rows={3}
              />
            </div>
          </CardContent>
        </Card>
        <div className="flex justify-end">
          <SubmitButton />
        </div>
      </form>

      {state.data && (
        <section>
          <h2 className="font-headline text-3xl font-bold mb-6">Analysis Results for <span className="text-primary">{fileName || 'Ingested Content'}</span></h2>
          <Card>
            <CardContent className="p-6 grid gap-6">
                <div className="space-y-2">
                    <h3 className="font-headline text-lg flex items-center gap-2"><FileText className="size-5 text-primary" /> Extracted Text</h3>
                    <div className="prose prose-sm dark:prose-invert max-h-60 overflow-auto rounded-md border bg-secondary/30 p-4">
                        <p>{state.data.extractedText}</p>
                    </div>
                </div>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    <div className="space-y-2">
                        <h3 className="font-headline text-lg flex items-center gap-2"><VenetianMask className="size-5 text-primary" /> Characters</h3>
                        <ul className="space-y-2">
                            {state.data.characters.map((char, i) => (
                                <li key={i} className="text-sm rounded-md border p-2">
                                    <p className="font-semibold">{char.name}</p>
                                    <p className="text-muted-foreground">{char.description}</p>
                                </li>
                            ))}
                        </ul>
                    </div>
                    <div className="space-y-2">
                        <h3 className="font-headline text-lg flex items-center gap-2"><Lightbulb className="size-5 text-primary" /> Plot Points</h3>
                        <div className="flex flex-col gap-2">
                            {state.data.plots.map((plot, i) => <Badge key={i} variant="secondary">{plot}</Badge>)}
                        </div>
                    </div>
                     <div className="space-y-2">
                        <h3 className="font-headline text-lg flex items-center gap-2"><Tags className="size-5 text-primary" /> Themes & Tags</h3>
                        <div className="flex flex-wrap gap-2">
                            {state.data.themes.map((theme, i) => <Badge key={i}>{theme}</Badge>)}
                            {state.data.tags.map((tag, i) => <Badge key={i} variant="outline">{tag}</Badge>)}
                        </div>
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
