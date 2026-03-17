'use client';

import { useFormStatus } from 'react-dom';
import { useActionState } from 'react';
import { generateAudio } from '../actions';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Loader2, Mic } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full sm:w-auto bg-accent text-accent-foreground hover:bg-accent/90">
      {pending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Mic className="mr-2 h-4 w-4" />}
      Generate Audio
    </Button>
  );
}

export function AudioLabClient() {
  const [state, formAction] = useActionState(generateAudio, {
    message: '',
    data: null,
  });

  return (
    <div className="grid gap-12">
      <form action={formAction} className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle className="font-headline">Dialogue Script</CardTitle>
            <CardDescription>
              Enter your script below. For multi-speaker dialogue, prefix each line with "Speaker1:" or "Speaker2:". For example:
              <br/>
              <code className="text-xs p-2 bg-secondary rounded-md mt-2 block">
                Speaker1: Hello, how are you?<br/>
                Speaker2: I am fine, thank you!
              </code>
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid gap-2">
              <Label htmlFor="script" className="sr-only">Dialogue Script</Label>
              <Textarea
                id="script"
                name="script"
                placeholder="Speaker1: The rain seems to wash away everything... except the memories."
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

      {state.data && state.data.audioDataUri && (
        <section>
          <h2 className="font-headline text-3xl font-bold mb-6">Generated Audio</h2>
          <Card>
            <CardContent className="p-6">
                <audio controls src={state.data.audioDataUri} className="w-full">
                    Your browser does not support the audio element.
                </audio>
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
