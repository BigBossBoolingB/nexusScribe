'use client';

import { useActionState, useTransition } from 'react';
import { useFormStatus } from 'react-dom';
import { generateWorld } from '../actions';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import { Loader2, Globe, Map, BookOpen, Users, Building2, Save } from 'lucide-react';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { useUser, useFirestore } from '@/firebase';
import { saveGeneratedContent } from '@/lib/services/collection';
import { useToast } from '@/hooks/use-toast';

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full sm:w-auto bg-accent text-accent-foreground hover:bg-accent/90">
      {pending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : 'Forge World'}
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
            sourceTool: 'WorldAnvil',
            input: generationData.input,
            output: generationData.output,
        });
        toast({
          title: 'Content Saved!',
          description: 'Your generated world has been saved to your collection.',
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

export function WorldAnvilClient() {
  const [state, formAction] = useActionState(generateWorld, {
    message: '',
    data: null,
  });

  return (
    <div className="grid gap-12">
      <form action={formAction} className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle className="font-headline">Define Your World or Subculture</CardTitle>
            <CardDescription>Provide the core concepts, and the AI will build the foundation of your new reality. To create a subculture, describe the main world it belongs to.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-2">
              <Label htmlFor="storyContext">Story Context / Genre</Label>
              <Textarea
                id="storyContext"
                name="storyContext"
                placeholder="e.g., High fantasy epic, cyberpunk dystopia, space opera..."
                required
                rows={3}
              />
              {state.issues?.storyContext && <p className="text-sm text-destructive mt-2">{state.issues.storyContext[0]}</p>}
            </div>
             <div className="grid gap-2">
              <Label htmlFor="parentWorldContext">Parent World Context (Optional: for creating subcultures)</Label>
              <Textarea
                id="parentWorldContext"
                name="parentWorldContext"
                placeholder="Describe the main world where this subculture exists. What is its geography, primary culture, and technology level?"
                rows={4}
              />
            </div>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="grid gap-2">
                <Label htmlFor="locationType">Location/Subculture Type</Label>
                <Input
                  id="locationType"
                  name="locationType"
                  placeholder="e.g., Kingdom, Floating City, Nomad Clan"
                  required
                />
                {state.issues?.locationType && <p className="text-sm text-destructive mt-2">{state.issues.locationType[0]}</p>}
              </div>
            </div>
            <div className="grid gap-2">
              <Label htmlFor="keyElements">Key Elements of the World/Subculture</Label>
              <Textarea
                id="keyElements"
                name="keyElements"
                placeholder="Describe unique magic systems, crucial technologies, main factions, historical events, cultural taboos, etc."
                required
                rows={4}
              />
              {state.issues?.keyElements && <p className="text-sm text-destructive mt-2">{state.issues.keyElements[0]}</p>}
            </div>
          </CardContent>
        </Card>
        <div className="flex justify-end">
          <SubmitButton />
        </div>
      </form>

      {state.data && (
        <section>
          <header className="mb-6 space-y-1 flex justify-between items-start">
            <div>
                <h2 className="font-headline text-4xl font-bold text-primary">{state.data.output.name}</h2>
                <p className="text-lg text-muted-foreground">{state.data.output.description}</p>
            </div>
            <SaveButton generationData={state.data} />
          </header>
          
          <div className="grid gap-8 lg:grid-cols-3">
            <div className="space-y-6 lg:col-span-2">
                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2"><BookOpen className="size-5" /> History</CardTitle>
                    </CardHeader>
                    <CardContent className="prose prose-sm dark:prose-invert">
                        {state.data.output.history}
                    </CardContent>
                </Card>
                 <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2"><Users className="size-5" /> Culture</CardTitle>
                    </CardHeader>
                    <CardContent className="prose prose-sm dark:prose-invert">
                        {state.data.output.culture}
                    </CardContent>
                </Card>
                 <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2"><Map className="size-5" /> Geography & Territory</CardTitle>
                    </CardHeader>
                    <CardContent className="prose prose-sm dark:prose-invert">
                        {state.data.output.geography}
                    </CardContent>
                </Card>
            </div>
            <div className="space-y-6">
                 <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2"><Building2 className="size-5" /> Key Locations</CardTitle>
                    </CardHeader>
                    <CardContent>
                       <Accordion type="single" collapsible className="w-full">
                         {state.data.output.keyLocations.map((loc, index) => (
                           <AccordionItem key={index} value={`loc-${index}`}>
                             <AccordionTrigger>{loc.name}</AccordionTrigger>
                             <AccordionContent className="prose prose-sm dark:prose-invert">
                               {loc.description}
                             </AccordionContent>
                           </AccordionItem>
                         ))}
                       </Accordion>
                    </CardContent>
                </Card>
            </div>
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
