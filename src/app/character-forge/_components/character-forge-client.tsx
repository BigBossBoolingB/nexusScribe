'use client';

import { useFormStatus } from 'react-dom';
import { useActionState, useTransition, useState } from 'react';
import { generateCharacters } from '../actions';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import { Loader2, Users, Heart, BookUser, Save, ScanFace, Sparkles, Image as ImageIcon } from 'lucide-react';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Badge } from '@/components/ui/badge';
import { useUser, useFirestore } from '@/firebase';
import { saveGeneratedContent } from '@/lib/services/collection';
import { useToast } from '@/hooks/use-toast';
import { generateCharacterImage } from '../image-actions';
import Image from 'next/image';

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

function CharacterImage({ character }: { character: any }) {
    const [isPending, startTransition] = useTransition();
    const [imageDataUri, setImageDataUri] = useState<string | null>(null);
    const [errorMessage, setErrorMessage] = useState<string | null>(null);
    const { toast } = useToast();

    const handleGenerate = (formData: FormData) => {
        startTransition(async () => {
            const result = await generateCharacterImage({ message: '', imageDataUri: null }, formData);
            if(result.imageDataUri) {
                setImageDataUri(result.imageDataUri);
                setErrorMessage(null);
                toast({ title: 'Image generated!', description: 'A portrait for your character has been created.' });
            } else {
                setErrorMessage(result.message);
                toast({ variant: 'destructive', title: 'Error', description: result.message });
            }
        });
    }

    return (
        <div className="mb-4 space-y-2">
            <div className="aspect-square w-full rounded-lg bg-secondary flex items-center justify-center overflow-hidden border">
            {imageDataUri ? (
                <Image
                src={imageDataUri}
                alt={`AI generated image of ${character.name}`}
                width={400}
                height={400}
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
                    <input type="hidden" name="description" value={character.description} />
                    <input type="hidden" name="appearance" value={character.appearance} />
                    <Button type="submit" className="w-full" variant="secondary" size="sm">
                        <Sparkles className="mr-2 h-4 w-4" />
                        Generate Portrait
                    </Button>
                </form>
            )}

            {errorMessage && <p className="text-destructive text-xs mt-2 text-center">{errorMessage}</p>}
        </div>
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
                    {state.issues?.storyContext && <p className="text-sm text-destructive">{state.issues.storyContext[0]}</p>}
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
                    {state.issues?.characterArchetype && <p className="text-sm text-destructive">{state.issues.characterArchetype[0]}</p>}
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
                     {state.issues?.numCharacters && <p className="text-sm text-destructive">{state.issues.numCharacters[0]}</p>}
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
                <CardContent className="p-4 flex-1 flex flex-col">
                    <CharacterImage character={char} />
                    <div className="flex-1 flex flex-col">
                        <div className="p-0">
                            <CardTitle className="font-headline text-2xl">{char.name}</CardTitle>
                            <p className="text-muted-foreground text-sm mt-1">{char.description}</p>
                        </div>
                        <div className="p-0 mt-4 flex-1 space-y-4">
                        <div className="space-y-1">
                            <h4 className="font-semibold text-sm">Personality</h4>
                            <div className="flex flex-wrap gap-2">
                                {char.personalityTraits.map((trait, i) => <Badge key={i} variant="secondary">{trait}</Badge>)}
                            </div>
                        </div>
                        <Accordion type="single" collapsible className="w-full">
                            <AccordionItem value="backstory">
                            <AccordionTrigger>
                                <div className="flex items-center gap-2 text-sm">
                                    <BookUser className="size-4" /> Backstory
                                </div>
                            </AccordionTrigger>
                            <AccordionContent className="prose prose-sm dark:prose-invert">
                                {char.backstory}
                            </AccordionContent>
                            </AccordionItem>
                            <AccordionItem value="details">
                            <AccordionTrigger>
                                <div className="flex items-center gap-2 text-sm">
                                    <ScanFace className="size-4" /> Details
                                </div>
                            </AccordionTrigger>
                            <AccordionContent className="prose prose-sm dark:prose-invert space-y-4">
                                <div>
                                    <h4 className="not-prose text-xs uppercase tracking-wider font-semibold">Appearance</h4>
                                    <p>{char.appearance}</p>
                                </div>
                                
                                <div>
                                    <h4 className="not-prose text-xs uppercase tracking-wider font-semibold">Motivations</h4>
                                    <div className="flex flex-wrap gap-1">
                                        {char.motivations.map((item, i) => <Badge key={i} variant="outline" className="not-prose">{item}</Badge>)}
                                    </div>
                                </div>

                                <div>
                                    <h4 className="not-prose text-xs uppercase tracking-wider font-semibold">Fears</h4>
                                    <div className="flex flex-wrap gap-1">
                                        {char.fears.map((item, i) => <Badge key={i} variant="outline" className="not-prose">{item}</Badge>)}
                                    </div>
                                </div>

                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <h4 className="not-prose text-xs uppercase tracking-wider font-semibold">Strengths</h4>
                                        <ul className="my-0 list-disc pl-4">
                                            {char.strengths.map((item, i) => <li key={i}>{item}</li>)}
                                        </ul>
                                    </div>
                                    <div>
                                        <h4 className="not-prose text-xs uppercase tracking-wider font-semibold">Weaknesses</h4>
                                        <ul className="my-0 list-disc pl-4">
                                            {char.weaknesses.map((item, i) => <li key={i}>{item}</li>)}
                                        </ul>
                                    </div>
                                </div>

                                <div>
                                    <h4 className="not-prose text-xs uppercase tracking-wider font-semibold">Quirk</h4>
                                    <p className="italic">"{char.quirk}"</p>
                                </div>

                            </AccordionContent>
                            </AccordionItem>
                            {char.relationships && char.relationships.length > 0 && (
                                <AccordionItem value="relationships">
                                    <AccordionTrigger>
                                        <div className="flex items-center gap-2 text-sm">
                                        <Users className="size-4" /> Relationships
                                        </div>
                                    </AccordionTrigger>
                                    <AccordionContent>
                                        <ul className="space-y-3">
                                        {char.relationships.map((rel, i) => (
                                            <li key={i} className="flex items-start gap-3">
                                                <Heart className="size-4 mt-1 shrink-0 text-primary" />
                                                <div>
                                                    <p className="font-semibold text-sm">{rel.targetCharacterName} <span className="text-xs font-normal text-muted-foreground">({rel.relationshipType})</span></p>
                                                    <p className="text-xs text-muted-foreground">{rel.dynamic}</p>
                                                </div>
                                            </li>
                                        ))}
                                        </ul>
                                    </AccordionContent>
                                </AccordionItem>
                            )}
                        </Accordion>
                        </div>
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
