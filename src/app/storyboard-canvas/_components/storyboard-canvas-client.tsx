'use client';

import { useFormStatus } from 'react-dom';
import { useActionState, useTransition, useState } from 'react';
import { generateStoryboard } from '../actions';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Loader2, Camera, Quote, Film, Sparkles, Image as ImageIcon, Save } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { generatePanelImage } from '../image-actions';
import { useToast } from '@/hooks/use-toast';
import Image from 'next/image';
import { useUser, useFirestore } from '@/firebase';
import { saveGeneratedContent } from '@/lib/services/collection';

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full sm:w-auto bg-accent text-accent-foreground hover:bg-accent/90">
      {pending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Film className="mr-2 size-4" />}
      Generate Storyboard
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
            sourceTool: 'StoryboardCanvas',
            input: generationData.input,
            output: generationData.output,
        });
        toast({
          title: 'Content Saved!',
          description: 'Your generated storyboard has been saved to your collection.',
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

function StoryboardPanelImage({ panel }: { panel: any }) {
    const [isPending, startTransition] = useTransition();
    const [imageDataUri, setImageDataUri] = useState<string | null>(null);
    const [errorMessage, setErrorMessage] = useState<string | null>(null);
    const { toast } = useToast();

    const handleGenerate = (formData: FormData) => {
        startTransition(async () => {
            const result = await generatePanelImage({ message: '', imageDataUri: null }, formData);
            if(result.imageDataUri) {
                setImageDataUri(result.imageDataUri);
                setErrorMessage(null);
                toast({ title: 'Image generated!', description: 'An image for your panel has been created.' });
            } else {
                setErrorMessage(result.message);
                toast({ variant: 'destructive', title: 'Error', description: result.message });
            }
        });
    }

    return (
        <div className="mb-4 space-y-2">
            <div className="aspect-video w-full rounded-lg bg-secondary flex items-center justify-center overflow-hidden border">
            {imageDataUri ? (
                <Image
                src={imageDataUri}
                alt={`AI generated image for panel ${panel.panelNumber}`}
                width={600}
                height={338}
                className="object-cover h-full w-full"
                />
            ) : isPending ? (
                <Loader2 className="size-8 animate-spin text-muted-foreground" />
            ) : (
                <ImageIcon className="size-12 text-muted-foreground/50" />
            )}
            </div>

            {!imageDataUri && !isPending && (
                <form action={handleGenerate}>
                    <input type="hidden" name="visualDescription" value={panel.visualDescription} />
                    <input type="hidden" name="cameraShot" value={panel.cameraShot} />
                    <Button type="submit" className="w-full" variant="secondary" size="sm">
                        <Sparkles className="mr-2 h-4 w-4" />
                        Generate Image
                    </Button>
                </form>
            )}

            {errorMessage && <p className="text-destructive text-xs mt-2 text-center">{errorMessage}</p>}
        </div>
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
              {state.issues?.sceneDescription && <p className="text-sm text-destructive mt-2">{state.issues.sceneDescription[0]}</p>}
            </div>
          </CardContent>
        </Card>
        <div className="flex justify-end">
          <SubmitButton />
        </div>
      </form>

      {state.data && (
        <section>
          <div className="flex justify-between items-center mb-6">
            <h2 className="font-headline text-3xl font-bold">Generated Storyboard</h2>
            <SaveButton generationData={state.data} />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {state.data.output.panels.map((panel) => (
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
                <CardContent className="flex-1 flex flex-col pt-6">
                  <StoryboardPanelImage panel={panel} />
                  <div className="space-y-4">
                    <p className="text-sm text-muted-foreground">{panel.visualDescription}</p>
                    {panel.dialogue && (
                      <blockquote className="border-l-2 border-primary pl-3 italic text-sm flex items-start gap-2">
                          <Quote className="size-4 shrink-0 text-primary/50" />
                          <span>{panel.dialogue}</span>
                      </blockquote>
                    )}
                  </div>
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
