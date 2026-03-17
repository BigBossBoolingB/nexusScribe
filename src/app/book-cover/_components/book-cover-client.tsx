'use client';

import { useFormStatus } from 'react-dom';
import { useActionState, useTransition } from 'react';
import { generateBookCover } from '../actions';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Loader2, Sparkles, Save } from 'lucide-react';
import Image from 'next/image';
import { Alert, AlertTitle, AlertDescription } from '@/components/ui/alert';
import { useUser, useFirestore } from '@/firebase';
import { useToast } from '@/hooks/use-toast';
import { saveGeneratedContent } from '@/lib/services/collection';

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full sm:w-auto bg-accent text-accent-foreground hover:bg-accent/90">
      {pending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Sparkles className="mr-2 h-4 w-4" />}
      Generate Cover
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
            sourceTool: 'BookCover',
            input: generationData.input,
            output: generationData.output,
        });
        toast({
          title: 'Content Saved!',
          description: 'Your generated book cover has been saved to your collection.',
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

export function BookCoverClient() {
  const [state, formAction] = useActionState(generateBookCover, {
    message: '',
    data: null,
  });

  return (
    <div className="grid md:grid-cols-2 gap-12">
      <div className="space-y-6">
        <form action={formAction} className="space-y-6">
            <Card>
            <CardHeader>
                <CardTitle className="font-headline">Cover Details</CardTitle>
                <CardDescription>
                    Provide the title, author, and a stylistic prompt for your book cover.
                </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                <div className="grid gap-2">
                    <Label htmlFor="title">Book Title</Label>
                    <Input
                        id="title"
                        name="title"
                        placeholder="The Last Lumen"
                        required
                    />
                     {state.issues?.title && <p className="text-sm text-destructive">{state.issues.title[0]}</p>}
                </div>
                 <div className="grid gap-2">
                    <Label htmlFor="author">Author Name (Optional)</Label>
                    <Input
                        id="author"
                        name="author"
                        placeholder="Jane Doe"
                    />
                </div>
                <div className="grid gap-2">
                    <Label htmlFor="stylePrompt">Style Prompt</Label>
                    <Textarea
                        id="stylePrompt"
                        name="stylePrompt"
                        placeholder="e.g., Epic fantasy, a lone figure with a glowing sword, dark and mysterious forest background, cinematic lighting..."
                        required
                        rows={5}
                    />
                    {state.issues?.stylePrompt && <p className="text-sm text-destructive">{state.issues.stylePrompt[0]}</p>}
                </div>
            </CardContent>
            </Card>
            <div className="flex justify-end">
                <SubmitButton />
            </div>
        </form>
      </div>
      
      <div className="space-y-6">
         <Card>
            <CardHeader className="flex flex-row items-start justify-between">
                <div>
                    <CardTitle className="font-headline">Generated Cover</CardTitle>
                </div>
                {state.data && <SaveButton generationData={state.data} />}
            </CardHeader>
            <CardContent>
                <div className="aspect-[2/3] w-full rounded-lg bg-secondary flex items-center justify-center overflow-hidden border">
                    {state.data?.output.imageDataUri ? (
                        <Image
                            src={state.data.output.imageDataUri}
                            alt="AI generated book cover"
                            width={500}
                            height={750}
                            className="object-contain h-full w-full"
                        />
                    ) : (
                       <div className="text-center text-muted-foreground p-8">
                            <Sparkles className="mx-auto size-12" />
                            <p className="mt-4">Your book cover will appear here.</p>
                       </div>
                    )}
                </div>
                 {state.message && !state.data?.output.imageDataUri && (
                    <Alert variant="destructive" className="mt-4">
                        <AlertTitle>Error</AlertTitle>
                        <AlertDescription>{state.message}</AlertDescription>
                    </Alert>
                )}
            </CardContent>
         </Card>
      </div>
    </div>
  );
}
