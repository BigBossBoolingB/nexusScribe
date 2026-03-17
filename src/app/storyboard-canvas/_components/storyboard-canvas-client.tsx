'use client';

import { useFormStatus } from 'react-dom';
import { useActionState } from 'react';
import { generateStoryboard } from '../actions';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Loader2, Camera, Quote, Film } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full sm:w-auto bg-accent text-accent-foreground hover:bg-accent/90">
      {pending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Film className="mr-2 size-4" />}
      Generate Storyboard
    </Button>
  );
}

export function StoryboardCanvasClient() {
  const [state, formAction] = useActionState(generateStoryboard, {
    message: '',
    data: null,
  });

  return (
    <div className="grid gap-12">
      <form action={formAction} className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle className="font-headline">Scene Description</CardTitle>
            <CardDescription>Provide a detailed description of your scene. Include characters, setting, key actions, dialogue, and the overall mood.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid gap-2">
              <Label htmlFor="sceneDescription" className="sr-only">Scene Description</Label>
              <Textarea
                id="sceneDescription"
                name="sceneDescription"
                placeholder="The detective enters the dimly lit office. Rain streaks down the window. A single lamp illuminates a cluttered desk. He notices an overturned picture frame..."
                required
                rows={8}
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
          <h2 className="font-headline text-3xl font-bold mb-6">Generated Storyboard</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {state.data.panels.map((panel) => (
              <Card key={panel.panelNumber} className="flex flex-col">
                <CardHeader>
                    <CardTitle className="flex items-center justify-between">
                        <span className="font-headline">Panel {panel.panelNumber}</span>
                        <Badge variant="secondary" className="flex items-center gap-1.5">
                            <Camera className="size-3" />
                            {panel.cameraShot}
                        </Badge>
                    </CardTitle>
                </CardHeader>
                <CardContent className="flex-1 space-y-4">
                  <p className="text-sm text-muted-foreground">{panel.visualDescription}</p>
                  {panel.dialogue && (
                    <blockquote className="border-l-2 border-primary pl-3 italic text-sm flex items-start gap-2">
                        <Quote className="size-4 shrink-0 text-primary/50" />
                        <span>{panel.dialogue}</span>
                    </blockquote>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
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
