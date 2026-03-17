'use client';

import { useState, useTransition, useEffect, useMemo, useCallback } from 'react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Book, FileText, Loader2, Sparkles, PlusCircle, Trash2, Pilcrow, AlertTriangle } from 'lucide-react';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { getCopilotSuggestions } from '../actions';
import type { AiWritingCopilotSuggestionsOutput } from '@/ai/flows/ai-writing-copilot-suggestions';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useUser, useFirestore, useCollection } from '@/firebase';
import { collection, query, orderBy } from 'firebase/firestore';
import { createDocument, updateDocumentContent, deleteDocument, type UserDocument } from '@/lib/services/documents';
import { Skeleton } from '@/components/ui/skeleton';
import { useToast } from '@/hooks/use-toast';
import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
    AlertDialogTrigger,
  } from "@/components/ui/alert-dialog"

export function EditorClient() {
  const { user } = useUser();
  const firestore = useFirestore();
  const { toast } = useToast();

  const [activeDocument, setActiveDocument] = useState<UserDocument | null>(null);
  const [editorContent, setEditorContent] = useState('');
  const [isSaving, setIsSaving] = useState(false);
  const [isCreating, setIsCreating] = useState(false);

  const documentsQuery = useMemo(() => {
    if (!user) return null;
    return query(collection(firestore, 'users', user.uid, 'documents'), orderBy('createdAt', 'asc'));
  }, [user, firestore]);

  const { data: documents, loading: docsLoading, error: docsError } = useCollection(documentsQuery);

  // Debounce logic
  useEffect(() => {
    if (!activeDocument || editorContent === activeDocument.content) {
      return;
    }
    
    setIsSaving(true);
    const handler = setTimeout(() => {
      if (user && activeDocument.id) {
        updateDocumentContent(firestore, user.uid, activeDocument.id, editorContent);
        setIsSaving(false);
      }
    }, 1500);

    return () => {
      clearTimeout(handler);
    };
  }, [editorContent, activeDocument, user, firestore]);


  const handleSelectDocument = (doc: UserDocument) => {
    setActiveDocument(doc);
    setEditorContent(doc.content || '');
  };

  const handleNewDocument = async () => {
    if (!user || !firestore) return;
    setIsCreating(true);
    try {
        const newDocRef = await createDocument(firestore, user.uid, { title: 'New Chapter' });
        // The useCollection hook will automatically pick up the new document.
        // We could optionally select it immediately.
        toast({
            title: "Chapter created",
            description: "A new chapter has been added to your manuscript."
        });
    } catch(e) {
        toast({
            variant: "destructive",
            title: "Error",
            description: "Could not create a new chapter."
        })
    } finally {
        setIsCreating(false);
    }
  };

  const handleDeleteDocument = (docId: string) => {
    if (!user || !firestore) return;

    deleteDocument(firestore, user.uid, docId);

    if (activeDocument?.id === docId) {
        setActiveDocument(null);
        setEditorContent('');
    }

    toast({
        title: "Chapter Deleted",
        description: "The chapter has been removed from your manuscript."
    })
  }

  return (
    <div className="grid h-full flex-1 grid-cols-1 md:grid-cols-[280px_1fr_350px] lg:grid-cols-[320px_1fr_400px] gap-6">
      <div className="flex flex-col rounded-lg border bg-card text-card-foreground">
        <div className="p-4 border-b flex justify-between items-center">
            <h2 className="font-headline text-xl font-semibold flex items-center gap-2">
                <Book className="size-5" />
                Manuscript
            </h2>
            <Button variant="ghost" size="sm" onClick={handleNewDocument} disabled={isCreating || !user}>
                {isCreating ? <Loader2 className="size-4 animate-spin" /> : <PlusCircle className="size-4" />}
            </Button>
        </div>
        <div className="flex-1 overflow-auto p-2">
            {docsLoading && (
                <div className="space-y-2 p-2">
                    <Skeleton className="h-8 w-full" />
                    <Skeleton className="h-8 w-full" />
                    <Skeleton className="h-8 w-4/5" />
                </div>
            )}
            {!docsLoading && documents && documents.length > 0 && (
                 <div className="space-y-1">
                    {documents.map((doc) => (
                        <div key={doc.id} className="group flex items-center pr-2">
                            <Button
                                variant="ghost"
                                size="sm"
                                className={`w-full justify-start gap-2 ${
                                activeDocument?.id === doc.id ? 'bg-primary/10 text-primary' : ''
                                }`}
                                onClick={() => handleSelectDocument(doc as UserDocument)}
                            >
                                <FileText className="size-4" />
                                <span className="flex-1 truncate">{doc.title}</span>
                            </Button>
                             <AlertDialog>
                                <AlertDialogTrigger asChild>
                                    <Button variant="ghost" size="icon" className="size-7 shrink-0 opacity-0 group-hover:opacity-100 text-muted-foreground hover:text-destructive">
                                        <Trash2 className="size-4" />
                                    </Button>
                                </AlertDialogTrigger>
                                <AlertDialogContent>
                                    <AlertDialogHeader>
                                        <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                                        <AlertDialogDescription>
                                            This action cannot be undone. This will permanently delete the chapter "{doc.title}".
                                        </AlertDialogDescription>
                                    </AlertDialogHeader>
                                    <AlertDialogFooter>
                                        <AlertDialogCancel>Cancel</AlertDialogCancel>
                                        <AlertDialogAction onClick={() => handleDeleteDocument(doc.id)} className="bg-destructive hover:bg-destructive/90">Delete</AlertDialogAction>
                                    </AlertDialogFooter>
                                </AlertDialogContent>
                            </AlertDialog>
                        </div>
                    ))}
                </div>
            )}
            {!docsLoading && documents?.length === 0 && (
                <div className="text-center p-8 text-sm text-muted-foreground">
                    <p>Your manuscript is empty.</p>
                    <p>Start by creating a new chapter.</p>
                </div>
            )}
            {docsError && (
                 <div className="p-4 text-sm text-destructive flex items-center gap-2">
                    <AlertTriangle className="size-4 shrink-0" />
                    <p>Error loading manuscript.</p>
                </div>
            )}
        </div>
      </div>
      <div className="relative flex flex-col">
        {activeDocument && (
            <>
                <div className="p-4 border-b rounded-t-lg bg-card flex justify-between items-center">
                    <h3 className="font-headline text-lg font-semibold">{activeDocument.title}</h3>
                    {isSaving && <div className="flex items-center gap-2 text-sm text-muted-foreground"><Loader2 className="size-4 animate-spin" /> Saving...</div>}
                </div>
                <Textarea
                key={activeDocument.id}
                value={editorContent}
                onChange={(e) => setEditorContent(e.target.value)}
                className="flex-1 resize-none rounded-b-lg rounded-t-none border-t-0 text-base leading-relaxed p-6"
                placeholder="Your story begins here..."
                />
            </>
        )}
        {!activeDocument && (
            <div className="flex flex-col items-center justify-center h-full rounded-lg border-2 border-dashed bg-card/50">
                <Pilcrow className="size-16 text-muted-foreground/50" />
                <h3 className="mt-4 text-xl font-semibold">Select a chapter</h3>
                <p className="mt-1 text-muted-foreground">Or create a new one to start writing.</p>
            </div>
        )}
      </div>
      <CopilotSidebar currentText={editorContent} disabled={!activeDocument} />
    </div>
  );
}


function CopilotSidebar({ currentText, disabled }: { currentText: string, disabled: boolean }) {
    const [isPending, startTransition] = useTransition();
    const [requestType, setRequestType] = useState<'suggestion' | 'rephrase' | 'plot_assistance' | 'character_assistance'>('suggestion');
    const [result, setResult] = useState<AiWritingCopilotSuggestionsOutput | null>(null);
  
    const handleAction = () => {
      startTransition(async () => {
        setResult(null);
        const res = await getCopilotSuggestions({ currentText, requestType });
        if (res) {
          setResult(res);
        }
      });
    };
  
    return (
      <Card className="flex flex-col">
          <CardHeader>
            <CardTitle className="font-headline text-xl flex items-center gap-2">
                <Sparkles className="size-5 text-primary" /> AI Writing Co-pilot
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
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
                  <RadioGroupItem value="suggestion" id="suggestion" className="peer sr-only" />
                  <Label htmlFor="suggestion" className="text-xs sm:text-sm flex h-full flex-col items-center justify-center rounded-md border-2 border-muted bg-popover p-3 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary">
                    Suggest
                  </Label>
                </div>
                <div>
                  <RadioGroupItem value="rephrase" id="rephrase" className="peer sr-only" />
                  <Label htmlFor="rephrase" className="text-xs sm:text-sm flex h-full flex-col items-center justify-center rounded-md border-2 border-muted bg-popover p-3 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary">
                    Rephrase
                  </Label>
                </div>
                <div>
                  <RadioGroupItem value="plot_assistance" id="plot_assistance" className="peer sr-only" />
                  <Label htmlFor="plot_assistance" className="text-xs sm:text-sm flex h-full flex-col items-center justify-center rounded-md border-2 border-muted bg-popover p-3 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary">
                    Plot
                  </Label>
                </div>
                <div>
                  <RadioGroupItem value="character_assistance" id="character_assistance" className="peer sr-only" />
                  <Label htmlFor="character_assistance" className="text-xs sm:text-sm flex h-full flex-col items-center justify-center rounded-md border-2 border-muted bg-popover p-3 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary">
                    Character
                  </Label>
                </div>
              </RadioGroup>
            </div>
            <Button onClick={handleAction} disabled={isPending || disabled} className="w-full bg-accent text-accent-foreground hover:bg-accent/90">
              {isPending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Sparkles className="mr-2 size-4" />}
              Get Suggestions
            </Button>
            
            <div className="flex-1 overflow-auto space-y-4 max-h-[calc(100vh-22rem)]">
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
          </CardContent>
      </Card>
    );
  }
