'use client';

import { useState, useTransition } from 'react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Book, FileText, Loader2, Sparkles, Wand2 } from 'lucide-react';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { getCopilotSuggestions } from '../actions';
import type { AiWritingCopilotSuggestionsOutput } from '@/ai/flows/ai-writing-copilot-suggestions';

const manuscript = {
  title: 'The Crimson Cipher',
  chapters: [
    {
      title: 'Chapter 1: The Midnight Courier',
      scenes: ['Scene 1: A Shadow in the Alley', 'Scene 2: The Mysterious Package'],
    },
    {
      title: 'Chapter 2: The Scholar\'s Secret',
      scenes: ['Scene 3: An Ancient Library', 'Scene 4: The Coded Message'],
    },
    {
      title: 'Chapter 3: City of Whispers',
      scenes: ['Scene 5: The informant', 'Scene 6: A Narrow Escape'],
    },
  ],
};

export function EditorClient() {
    const [activeScene, setActiveScene] = useState('Scene 1: A Shadow in the Alley');
    const [editorContent, setEditorContent] = useState(
        "The rain fell in slick, oily sheets, plastering loose refuse to the cobblestones of the narrow alley. A lone figure, huddled in a rain-soaked cloak, pressed against the cold brick, his breath misting in the frigid air. He was waiting. The package in his satchel felt heavier than it should, a dense, leaden weight against his hip. A flicker of movement at the alley's end drew his attention. A shadow detached itself from the deeper darkness, taking the form of a man. This was it."
      );
  
  return (
    <div className="grid flex-1 grid-cols-1 md:grid-cols-[280px_1fr] lg:grid-cols-[320px_1fr] gap-6">
      <div className="flex flex-col rounded-lg border bg-card text-card-foreground">
        <div className="p-4 border-b">
            <h2 className="font-headline text-xl font-semibold flex items-center gap-2">
                <Book className="size-5" />
                Manuscript
            </h2>
        </div>
        <div className="flex-1 overflow-auto p-2">
            <Accordion type="multiple" defaultValue={['Chapter 1: The Midnight Courier']} className="w-full">
            {manuscript.chapters.map((chapter) => (
                <AccordionItem key={chapter.title} value={chapter.title}>
                <AccordionTrigger className="text-base px-2 hover:bg-accent/50 rounded-md">
                    {chapter.title}
                </AccordionTrigger>
                <AccordionContent>
                    <ul className="pl-4 pt-2">
                    {chapter.scenes.map((scene) => (
                        <li key={scene}>
                        <Button
                            variant="ghost"
                            size="sm"
                            className={`w-full justify-start gap-2 ${
                            activeScene === scene ? 'bg-primary/10 text-primary' : ''
                            }`}
                            onClick={() => setActiveScene(scene)}
                        >
                            <FileText className="size-4" />
                            {scene}
                        </Button>
                        </li>
                    ))}
                    </ul>
                </AccordionContent>
                </AccordionItem>
            ))}
            </Accordion>
        </div>
      </div>
      <div className="relative flex flex-col">
        <div className="p-4 border-b rounded-t-lg bg-card">
            <h3 className="font-headline text-lg font-semibold">{activeScene}</h3>
        </div>
        <Textarea
          value={editorContent}
          onChange={(e) => setEditorContent(e.target.value)}
          className="flex-1 resize-none rounded-b-lg rounded-t-none border-t-0 text-base leading-relaxed p-6"
          placeholder="Your story begins here..."
        />
        <CopilotDialog currentText={editorContent} />
      </div>
    </div>
  );
}


function CopilotDialog({ currentText }: { currentText: string }) {
    const [isPending, startTransition] = useTransition();
    const [dialogOpen, setDialogOpen] = useState(false);
    const [requestType, setRequestType] = useState<'suggestion' | 'rephrase' | 'plot_assistance' | 'character_assistance'>('suggestion');
    const [result, setResult] = useState<AiWritingCopilotSuggestionsOutput | null>(null);
  
    const handleAction = () => {
      startTransition(async () => {
        const res = await getCopilotSuggestions({ currentText, requestType });
        if (res) {
          setResult(res);
        }
      });
    };

    const resetAndClose = () => {
        setResult(null);
        setDialogOpen(false);
    }
  
    return (
      <Dialog open={dialogOpen} onOpenChange={(open) => {
        if (!open) resetAndClose();
        else setDialogOpen(true);
      }}>
        <DialogTrigger asChild>
            <Button
                size="lg"
                className="absolute bottom-6 right-6 rounded-full shadow-lg bg-accent text-accent-foreground hover:bg-accent/90"
            >
                <Wand2 className="mr-2 size-5" />
                AI Co-pilot
            </Button>
        </DialogTrigger>
        <DialogContent className="sm:max-w-[625px]">
          <DialogHeader>
            <DialogTitle className="font-headline text-2xl flex items-center gap-2">
                <Sparkles className="size-6 text-primary" /> AI Writing Co-pilot
            </DialogTitle>
            <DialogDescription>
              Select an assistance type to get AI-powered feedback on your current text.
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-6 py-4">
            <div className="grid gap-3">
              <Label>Assistance Type</Label>
              <RadioGroup
                value={requestType}
                onValueChange={(value) => setRequestType(value as any)}
                className="grid grid-cols-2 gap-4"
              >
                <div>
                  <RadioGroupItem value="suggestion" id="suggestion" className="peer sr-only" />
                  <Label htmlFor="suggestion" className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary">
                    Suggest Edits
                  </Label>
                </div>
                <div>
                  <RadioGroupItem value="rephrase" id="rephrase" className="peer sr-only" />
                  <Label htmlFor="rephrase" className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary">
                    Rephrase Text
                  </Label>
                </div>
                <div>
                  <RadioGroupItem value="plot_assistance" id="plot_assistance" className="peer sr-only" />
                  <Label htmlFor="plot_assistance" className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary">
                    Plot Assistance
                  </Label>
                </div>
                <div>
                  <RadioGroupItem value="character_assistance" id="character_assistance" className="peer sr-only" />
                  <Label htmlFor="character_assistance" className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary">
                    Character Help
                  </Label>
                </div>
              </RadioGroup>
            </div>
            <Button onClick={handleAction} disabled={isPending}>
              {isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Get Suggestions
            </Button>
            {isPending && (
                <div className="flex items-center justify-center text-sm text-muted-foreground">
                    <Loader2 className="mr-2 size-4 animate-spin" />
                    Thinking...
                </div>
            )}
            {result && (
              <div className="space-y-4 max-h-[300px] overflow-auto p-1">
                <h4 className="font-headline text-lg">Suggestions</h4>
                {result.suggestions && result.suggestions.length > 0 && (
                  <ul className="list-disc space-y-2 pl-5 text-sm">
                    {result.suggestions.map((s, i) => <li key={i}>{s}</li>)}
                  </ul>
                )}
                {result.rephrasedOptions && result.rephrasedOptions.length > 0 && (
                  <ul className="space-y-3 text-sm">
                    {result.rephrasedOptions.map((s, i) => (
                      <li key={i} className="rounded-md border p-3 bg-secondary/50">{s}</li>
                    ))}
                  </ul>
                )}
                {result.plotAssistance && (
                  <p className="text-sm rounded-md border p-3 bg-secondary/50">{result.plotAssistance}</p>
                )}
                {result.characterAssistance && (
                  <p className="text-sm rounded-md border p-3 bg-secondary/50">{result.characterAssistance}</p>
                )}
              </div>
            )}
          </div>
        </DialogContent>
      </Dialog>
    );
  }
