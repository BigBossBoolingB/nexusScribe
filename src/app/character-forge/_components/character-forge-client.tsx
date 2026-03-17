'use client';

import { useFormStatus } from 'react-dom';
import { useActionState, useTransition } from 'react';
import { generateCharacters } from '../actions';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import { Loader2, Users, Heart, BookUser, Save, ScanFace } from 'lucide-react';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Badge } from '@/components/ui/badge';
import { useUser, useFirestore } from '@/firebase';
import { saveGeneratedContent } from '@/lib/services/collection';
import { useToast } from '@/hooks/use-toast';

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full sm:w-auto bg-accent text-accent-foreground hover:bg-accent/90">
      {pending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
      Generate Characters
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
            sourceTool: 'CharacterForge',
            input: generationData.input,
            output: generationData.output,
        });
        toast({
          title: 'Content Saved!',
          description: 'Your generated characters have been saved to your collection.',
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

export function CharacterForgeClient() {
  const [state, formAction] = useActionState(generateCharacters, {
    message: '',
    data: null,
  });

  return (
    <div className="grid gap-12">
      <form action={formAction} className="space-y-6">
        <Card>
            <CardHeader>
                <CardTitle className="font-headline">Define Your Characters</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
                <div className="grid gap-2">
                    <Label htmlFor="storyContext">Story Context</Label>
                    <Textarea
                    id="storyContext"
                    name="storyContext"
                    placeholder="Describe your story's setting, genre, and core conflict..."
                    required
                    rows={4}
                    />
                </div>
                <div className="grid gap-2">
                    <Label htmlFor="characterPrompt">Character Prompt (Optional)</Label>
                    <Textarea
                        id="characterPrompt"
                        name="characterPrompt"
                        placeholder="e.g., A thief who only steals memories, an old god living in a skyscraper, a character named 'Silas' who is afraid of heights..."
                        rows={3}
                    />
                </div>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div className="grid gap-2">
                    <Label htmlFor="characterArchetype">Character Archetype</Label>
                    <Input
                        id="characterArchetype"
                        name="characterArchetype"
                        placeholder="e.g., grizzled detective, naive chosen one"
                        required
                    />
                    </div>
                    <div className="grid gap-2">
                    <Label htmlFor="numCharacters">Number of Characters (1-5)</Label>
                    <Input
                        id="numCharacters"
                        name="numCharacters"
                        type="number"
                        defaultValue="1"
                        min="1"
                        max="5"
                        required
                    />
                    </div>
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
            <h2 className="font-headline text-3xl font-bold">Generated Characters</h2>
            <SaveButton generationData={state.data} />
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {state.data.output.characters.map((char, index) => (
              <Card key={index} className="flex flex-col">
                <CardHeader>
                  <CardTitle className="font-headline text-2xl">{char.name}</CardTitle>
                  <p className="text-muted-foreground">{char.description}</p>
                </CardHeader>
                <CardContent className="flex-1 space-y-4">
                  <div className="space-y-1">
                    <h4 className="font-semibold">Personality Traits</h4>
                    <div className="flex flex-wrap gap-2">
                        {char.personalityTraits.map((trait, i) => <Badge key={i} variant="secondary">{trait}</Badge>)}
                    </div>
                  </div>
                  <Accordion type="single" collapsible className="w-full">
                    <AccordionItem value="backstory">
                      <AccordionTrigger>
                        <div className="flex items-center gap-2">
                            <BookUser className="size-4" /> Backstory
                        </div>
                      </AccordionTrigger>
                      <AccordionContent className="prose prose-sm dark:prose-invert">
                        {char.backstory}
                      </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="details">
                      <AccordionTrigger>
                        <div className="flex items-center gap-2">
                            <ScanFace className="size-4" /> Details
                        </div>
                      </AccordionTrigger>
                      <AccordionContent className="prose prose-sm dark:prose-invert space-y-4">
                        <div>
                            <h4 className="not-prose">Appearance</h4>
                            <p>{char.appearance}</p>
                        </div>
                        
                        <div>
                            <h4 className="not-prose">Motivations</h4>
                            <div className="flex flex-wrap gap-1">
                                {char.motivations.map((item, i) => <Badge key={i} variant="secondary" className="not-prose">{item}</Badge>)}
                            </div>
                        </div>

                        <div>
                            <h4 className="not-prose">Fears</h4>
                            <div className="flex flex-wrap gap-1">
                                {char.fears.map((item, i) => <Badge key={i} variant="secondary" className="not-prose">{item}</Badge>)}
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <h4 className="not-prose">Strengths</h4>
                                <ul className="my-0">
                                    {char.strengths.map((item, i) => <li key={i}>{item}</li>)}
                                </ul>
                            </div>
                            <div>
                                <h4 className="not-prose">Weaknesses</h4>
                                 <ul className="my-0">
                                    {char.weaknesses.map((item, i) => <li key={i}>{item}</li>)}
                                </ul>
                            </div>
                        </div>

                        <div>
                            <h4 className="not-prose">Quirk</h4>
                            <p className="italic">"{char.quirk}"</p>
                        </div>

                      </AccordionContent>
                    </AccordionItem>
                    {char.relationships && char.relationships.length > 0 && (
                        <AccordionItem value="relationships">
                            <AccordionTrigger>
                                <div className="flex items-center gap-2">
                                <Users className="size-4" /> Relationships
                                </div>
                            </AccordionTrigger>
                            <AccordionContent>
                                <ul className="space-y-3">
                                {char.relationships.map((rel, i) => (
                                    <li key={i} className="flex items-start gap-3">
                                        <Heart className="size-4 mt-1 shrink-0 text-primary" />
                                        <div>
                                            <p className="font-semibold">{rel.targetCharacterName} <span className="text-sm font-normal text-muted-foreground">({rel.relationshipType})</span></p>
                                            <p className="text-sm text-muted-foreground">{rel.dynamic}</p>
                                        </div>
                                    </li>
                                ))}
                                </ul>
                            </AccordionContent>
                        </AccordionItem>
                    )}
                  </Accordion>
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
