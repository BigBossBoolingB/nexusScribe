'use client';

import { useState, useTransition, useCallback } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Sparkles, Loader2, ClipboardPaste } from 'lucide-react';
import { getCopilotSuggestions } from '@/app/editor/actions';
import type { AiWritingCopilotSuggestionsOutput } from '@/ai/flows/ai-writing-copilot-suggestions';
import { useToast } from '@/hooks/use-toast';

interface CopilotSidebarProps {
    selection: string;
    fullContent: string;
    disabled: boolean;
    onApplySuggestion: (text: string) => void;
}

export function CopilotSidebar({ selection, fullContent, disabled, onApplySuggestion }: CopilotSidebarProps) {
    const [isPending, startTransition] = useTransition();
    const [requestType, setRequestType] = useState<'suggestion' | 'rephrase' | 'plot_assistance' | 'character_assistance'>('suggestion');
    const [result, setResult] = useState<AiWritingCopilotSuggestionsOutput | null>(null);
    const { toast } = useToast();

    const handleAction = () => {
      startTransition(async () => {
        setResult(null);

        const currentText = selection || fullContent.slice(-2000);

        const res = await getCopilotSuggestions({
            currentText,
            requestType,
            fullContext: fullContent
        });

        if (res) {
          setResult(res);
        }
      });
    };

    return (
      <Card className="flex flex-col h-full border-none shadow-none bg-transparent">
          <CardHeader className="px-0 pt-0">
            <CardTitle className="font-headline text-xl flex items-center gap-2">
                <Sparkles className="size-5 text-primary" /> AI Writing Co-pilot
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6 px-0">
            <div className="grid gap-3">
              <Label>Assistance Type</Label>
              <RadioGroup
                value={requestType}
                onValueChange={(value) => {
                    setRequestType(value as any);
                    setResult(null); // Clear results when changing type
                }}
                className="grid grid-cols-2 gap-2"
                disabled={disabled}
              >
                <div>
                  <RadioGroupItem value="suggestion" id="sidebar-suggestion" className="peer sr-only" />
                  <Label htmlFor="sidebar-suggestion" className="text-xs sm:text-sm flex h-full flex-col items-center justify-center rounded-md border-2 border-muted bg-popover p-3 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary cursor-pointer">
                    Suggest
                  </Label>
                </div>
                <div>
                  <RadioGroupItem value="rephrase" id="sidebar-rephrase" className="peer sr-only" />
                  <Label htmlFor="sidebar-rephrase" className="text-xs sm:text-sm flex h-full flex-col items-center justify-center rounded-md border-2 border-muted bg-popover p-3 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary cursor-pointer">
                    Rephrase
                  </Label>
                </div>
                <div>
                  <RadioGroupItem value="plot_assistance" id="sidebar-plot_assistance" className="peer sr-only" />
                  <Label htmlFor="sidebar-plot_assistance" className="text-xs sm:text-sm flex h-full flex-col items-center justify-center rounded-md border-2 border-muted bg-popover p-3 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary cursor-pointer">
                    Plot
                  </Label>
                </div>
                <div>
                  <RadioGroupItem value="character_assistance" id="sidebar-character_assistance" className="peer sr-only" />
                  <Label htmlFor="sidebar-character_assistance" className="text-xs sm:text-sm flex h-full flex-col items-center justify-center rounded-md border-2 border-muted bg-popover p-3 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary cursor-pointer">
                    Character
                  </Label>
                </div>
              </RadioGroup>
            </div>
            <Button onClick={handleAction} disabled={isPending || disabled} className="w-full bg-accent text-accent-foreground hover:bg-accent/90">
              {isPending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Sparkles className="mr-2 size-4" />}
              Get Suggestions
            </Button>

            <div className="flex-1 overflow-auto space-y-4 max-h-[500px]">
                {isPending && (
                    <div className="flex items-center justify-center text-sm text-muted-foreground p-8">
                        <Loader2 className="mr-2 size-4 animate-spin" />
                        Thinking...
                    </div>
                )}
                {result && (
                <div className="space-y-4 p-1">
                    <h4 className="font-headline text-lg">Suggestions</h4>
                    {result.suggestions && result.suggestions.length > 0 && (
                        <ul className="space-y-3 text-sm">
                            {result.suggestions.map((s, i) => (
                                <li key={i} className="group rounded-md border p-3 bg-secondary/50 flex justify-between items-start gap-2">
                                    <span>{s}</span>
                                    <Button variant="ghost" size="icon" className="size-7 shrink-0 -mr-1 -mt-1 opacity-0 group-hover:opacity-100" onClick={() => onApplySuggestion(s)} title="Replace selection">
                                        <ClipboardPaste className="size-4" />
                                    </Button>
                                </li>
                            ))}
                        </ul>
                    )}
                    {result.rephrasedOptions && result.rephrasedOptions.length > 0 && (
                        <ul className="space-y-3 text-sm">
                            {result.rephrasedOptions.map((s, i) => (
                                <li key={i} className="group rounded-md border p-3 bg-secondary/50 flex justify-between items-start gap-2">
                                    <span>{s}</span>
                                    <Button variant="ghost" size="icon" className="size-7 shrink-0 -mr-1 -mt-1 opacity-0 group-hover:opacity-100" onClick={() => onApplySuggestion(s)} title="Replace selection">
                                        <ClipboardPaste className="size-4" />
                                    </Button>
                                </li>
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
          </CardContent>
      </Card>
    );
}
