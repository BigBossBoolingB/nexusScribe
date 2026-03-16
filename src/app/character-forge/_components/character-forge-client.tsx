'use client';

import { useFormStatus } from 'react-dom';
import { useActionState } from 'react';
import { generateCharacters } from '../actions';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import { Loader2, Users, Heart, BookUser } from 'lucide-react';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Badge } from '@/components/ui/badge';

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full sm:w-auto bg-accent text-accent-foreground hover:bg-accent/90">
      {pending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
      Generate Characters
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
          <h2 className="font-headline text-3xl font-bold mb-6">Generated Characters</h2>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {state.data.characters.map((char, index) => (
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
