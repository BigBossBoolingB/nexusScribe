'use client';

import { useFormStatus } from 'react-dom';
import { useActionState } from 'react';
import { generateVideo } from '../actions';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Loader2, Video, Wand2 } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Slider } from '@/components/ui/slider';
import { useState } from 'react';

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full sm:w-auto bg-accent text-accent-foreground hover:bg-accent/90">
      {pending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Wand2 className="mr-2 h-4 w-4" />}
      Generate Video
    </Button>
  );
}

export function SceneToVideoClient() {
  const [state, formAction] = useActionState(generateVideo, {
    message: '',
    data: null,
  });
  const [duration, setDuration] = useState(5);

  return (
    <div className="grid gap-12">
      <form action={formAction} className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle className="font-headline">Scene Description</CardTitle>
            <CardDescription>
              Describe the scene you want to visualize. Be as descriptive as possible for the best results.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid gap-2">
              <Label htmlFor="prompt" className="sr-only">Scene Prompt</Label>
              <Textarea
                id="prompt"
                name="prompt"
                placeholder="e.g., A majestic dragon soaring over a mystical forest at dawn."
                required
                rows={6}
              />
              {state.issues?.prompt && <p className="text-sm text-destructive">{state.issues.prompt[0]}</p>}
            </div>
             <div className="grid gap-4">
                <div className="flex justify-between">
                  <Label htmlFor="duration">Duration (seconds)</Label>
                  <span className="text-sm text-muted-foreground font-mono">{duration}s</span>
                </div>
                <input type="hidden" name="duration" value={duration} />
                <Slider
                    id="duration"
                    min={2}
                    max={8}
                    step={1}
                    value={[duration]}
                    onValueChange={(value) => setDuration(value[0])}
                />
            </div>
          </CardContent>
        </Card>
        <div className="flex justify-end">
          <SubmitButton />
        </div>
      </form>
      
      {useFormStatus().pending && (
        <Card>
            <CardContent className="p-6 flex flex-col items-center justify-center text-center gap-4">
                <Loader2 className="size-10 animate-spin text-primary" />
                <p className="text-muted-foreground">Generating your video... This can take up to 2 minutes.</p>
                <p className="text-xs text-muted-foreground/50">Please do not navigate away from this page.</p>
            </CardContent>
        </Card>
      )}

      {state.data && state.data.videoDataUri && (
        <section>
          <h2 className="font-headline text-3xl font-bold mb-6">Generated Video</h2>
          <Card>
            <CardContent className="p-6">
                <video controls autoPlay loop src={state.data.videoDataUri} className="w-full rounded-lg bg-black border">
                    Your browser does not support the video tag.
                </video>
            </CardContent>
          </Card>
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
