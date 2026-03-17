'use client';

import { useFormStatus } from 'react-dom';
import { useActionState, useState, useEffect, useTransition } from 'react';
import { generatePlot } from '../actions';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Loader2, ArrowUp, ArrowDown, Save } from 'lucide-react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import type { PlotWeaverStructuringOutput } from '@/ai/flows/plot-weaver-structuring';
import { useUser, useFirestore } from '@/firebase';
import { saveGeneratedContent } from '@/lib/services/collection';
import { useToast } from '@/hooks/use-toast';

type PlotPoint = PlotWeaverStructuringOutput['plotPoints'][0];

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full sm:w-auto bg-accent text-accent-foreground hover:bg-accent/90">
      {pending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
      Weave My Plot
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
            sourceTool: 'PlotWeaver',
            input: generationData.input,
            output: generationData.output,
        });
        toast({
          title: 'Content Saved!',
          description: 'Your generated plot has been saved to your collection.',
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

export function PlotWeaverClient() {
  const [state, formAction] = useActionState(generatePlot, {
    message: '',
    data: null,
  });

  const [plotPoints, setPlotPoints] = useState<PlotPoint[]>([]);

  useEffect(() => {
    if (state.data) {
      setPlotPoints(state.data.output.plotPoints);
    }
  }, [state.data]);

  const handleMove = (index: number, direction: 'up' | 'down') => {
    const newPlotPoints = [...plotPoints];
    const targetIndex = direction === 'up' ? index - 1 : index + 1;

    if (targetIndex < 0 || targetIndex >= newPlotPoints.length) {
      return;
    }

    const [movedItem] = newPlotPoints.splice(index, 1);
    newPlotPoints.splice(targetIndex, 0, movedItem);
    setPlotPoints(newPlotPoints);
  };

  return (
    <div className="grid gap-12">
      <form action={formAction} className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle className="font-headline">Craft Your Narrative</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-2">
              <Label htmlFor="storyIdea">Book Summary or Story Idea</Label>
              <Textarea
                id="storyIdea"
                name="storyIdea"
                placeholder="A space pirate captain who discovers a lost royal heir, and must choose between a huge bounty and protecting the child from an evil empire..."
                required
                rows={4}
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="storyArc">Narrative Structure</Label>
              <Select name="storyArc" defaultValue="3-Act Structure">
                <SelectTrigger>
                  <SelectValue placeholder="Select a story arc" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="3-Act Structure">3-Act Structure</SelectItem>
                  <SelectItem value="Hero's Journey">Hero's Journey</SelectItem>
                  <SelectItem value="6-Act Structure">6-Act Structure</SelectItem>
                  <SelectItem value="9-Act Structure">9-Act Structure</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>
        <div className="flex justify-end">
          <SubmitButton />
        </div>
      </form>

      {state.data && plotPoints.length > 0 && (
        <section>
          <header className="mb-6 space-y-2 flex justify-between items-start">
            <div>
              <h2 className="font-headline text-3xl font-bold">{state.data.output.title}</h2>
              <p className="text-muted-foreground max-w-2xl">{state.data.output.summary}</p>
            </div>
            <SaveButton generationData={state.data} />
          </header>
          <Accordion type="single" collapsible className="w-full space-y-2" defaultValue={plotPoints[0]?.title}>
            {plotPoints.map((point, index) => (
                <AccordionItem key={`${point.title}-${index}`} value={point.title} className="rounded-lg border bg-card px-4">
                    <AccordionTrigger className="py-4 text-left font-headline text-lg hover:no-underline group">
                      <div className="flex items-center justify-between w-full pr-4">
                        <span className="truncate">
                          {index + 1}. {point.title}
                        </span>
                        <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                          <Button
                            variant="ghost"
                            size="icon"
                            className="size-7"
                            disabled={index === 0}
                            onClick={(e) => { e.stopPropagation(); handleMove(index, 'up'); }}
                          >
                            <ArrowUp className="size-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="size-7"
                            disabled={index === plotPoints.length - 1}
                            onClick={(e) => { e.stopPropagation(); handleMove(index, 'down'); }}
                          >
                            <ArrowDown className="size-4" />
                          </Button>
                        </div>
                      </div>
                    </AccordionTrigger>
                    <AccordionContent className="prose prose-sm dark:prose-invert pb-4">
                        {point.description}
                    </AccordionContent>
                </AccordionItem>
            ))}
          </Accordion>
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
