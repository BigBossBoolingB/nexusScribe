'use client';

import { useState, useTransition, useEffect, useMemo, useCallback, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';



type FormattingType = 'bold' | 'italic' | 'h1' | 'h2' | 'h3' | 'h4' | 'ul' | 'ol';

function EditorToolbar({ onFormat }: { onFormat: (format: FormattingType) => void }) {
    return (
        <div className="flex items-center gap-1 p-2 border-b border-x rounded-t-lg bg-card">
            <Button variant="ghost" size="icon" onClick={() => onFormat('bold')} title="Bold">
                <Bold className="size-4" />
            </Button>
            <Button variant="ghost" size="icon" onClick={() => onFormat('italic')} title="Italic">
                <Italic className="size-4" />
            </Button>
            <Button variant="ghost" size="icon" onClick={() => onFormat('h1')} title="Heading 1">
                <Heading1 className="size-4" />
            </Button>
            <Button variant="ghost" size="icon" onClick={() => onFormat('h2')} title="Heading 2">
                <Heading2 className="size-4" />
            </Button>
            <Button variant="ghost" size="icon" onClick={() => onFormat('h3')} title="Heading 3">
                <Heading3 className="size-4" />
            </Button>
            <Button variant="ghost" size="icon" onClick={() => onFormat('h4')} title="Heading 4">
                <Heading4 className="size-4" />
            </Button>
            <Button variant="ghost" size="icon" onClick={() => onFormat('ul')} title="Bulleted List">
                <List className="size-4" />
            </Button>
            <Button variant="ghost" size="icon" onClick={() => onFormat('ol')} title="Numbered List">
                <ListOrdered className="size-4" />
            </Button>
        </div>
    );
}

function ExportButton({ documents, disabled }: { documents: UserDocument[] | null, disabled: boolean }) {
    const [isExporting, setIsExporting] = useState(false);
    const { toast } = useToast();

    const getFullManuscript = () => {
        if (!documents || documents.length === 0) return { text: '', title: 'Untitled' };
        const fullContent = documents.map(doc =>
            `# ${doc.title}\n\n${doc.content}`
        ).join('\n\n---\n\n');
        const title = documents[0]?.title.split(' ')[0].replace(/[^a-zA-Z0-9]/g, '') || 'Manuscript';
        return { text: fullContent, title };
    };

    const exportAsTxt = () => {
        toast({ title: 'Exporting as TXT...', description: 'Your download will begin shortly.' });
        const { text, title } = getFullManuscript();
        const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
        saveAs(blob, `${title}.txt`);
    };

    const exportAsDocx = async () => {
        setIsExporting(true);
        toast({ title: 'Exporting as DOCX...', description: 'Generating your Word document.' });
        const { text, title } = getFullManuscript();

        try {
            const paragraphs: Paragraph[] = text.split('\n').map(p => {
                const trimmed = p.trim();
                if (trimmed.startsWith('# ')) {
                    return new Paragraph({
                        children: [new TextRun({ text: trimmed.substring(2), bold: true, size: 48 })],
                        heading: HeadingLevel.HEADING_1,
                        spacing: { after: 240 },
                    });
                }
                if (trimmed.startsWith('## ')) {
                     return new Paragraph({
                        children: [new TextRun({ text: trimmed.substring(3), bold: true, size: 36 })],
                        heading: HeadingLevel.HEADING_2,
                        spacing: { after: 200 },
                    });
                }
                 if (trimmed.startsWith('### ')) {
                     return new Paragraph({
                        children: [new TextRun({ text: trimmed.substring(4), bold: true, size: 28 })],
                        heading: HeadingLevel.HEADING_3,
                        spacing: { after: 160 },
                    });
                }
                 if (trimmed.startsWith('#### ')) {
                     return new Paragraph({
                        children: [new TextRun({ text: trimmed.substring(5), bold: true, size: 24 })],
                        heading: HeadingLevel.HEADING_4,
                        spacing: { after: 120 },
                    });
                }
                if (trimmed === '---') {
                    return new Paragraph({ children: [new TextRun('')]});
                }
                return new Paragraph({ children: [new TextRun(p)] });
            });
    
            const doc = new Document({
                sections: [{
                    properties: {},
                    children: paragraphs,
                }],
            });
    
            const blob = await Packer.toBlob(doc);
            saveAs(blob, `${title}.docx`);
        } catch (e) {
            console.error(e);
            toast({ variant: 'destructive', title: 'Export Failed', description: 'Could not export as DOCX.' });
        } finally {
            setIsExporting(false);
        }
    };
    
    const renderAndCapture = async (format: 'pdf' | 'png') => {
        setIsExporting(true);
        toast({ title: `Exporting as ${format.toUpperCase()}...`, description: 'Please wait, this may take a moment.' });
        const { text, title } = getFullManuscript();
        const html = await marked.parse(text);

        const printArea = document.createElement('div');
        printArea.id = 'print-area';
        printArea.innerHTML = html;
        
        Object.assign(printArea.style, {
            position: 'absolute',
            left: '-9999px',
            top: '0',
            width: '210mm',
            minHeight: '297mm',
            background: 'white',
            color: 'black',
            padding: '20mm',
            fontFamily: 'serif',
            fontSize: '12pt',
            lineHeight: '1.5',
        });
        document.body.appendChild(printArea);

        try {
            const canvas = await html2canvas(printArea, { scale: 2 });
            if (format === 'png') {
                saveAs(canvas.toDataURL('image/png'), `${title}_page1.png`);
            } else {
                const imgData = canvas.toDataURL('image/png');
                const pdf = new jsPDF('p', 'mm', 'a4');
                const pdfWidth = pdf.internal.pageSize.getWidth();
                const pdfHeight = pdf.internal.pageSize.getHeight();
                const canvasWidth = canvas.width;
                const canvasHeight = canvas.height;
                const ratio = canvasWidth / pdfWidth;
                const imgHeight = canvasHeight / ratio;
                let heightLeft = imgHeight;
                let position = 0;

                pdf.addImage(imgData, 'PNG', 0, position, pdfWidth, imgHeight);
                heightLeft -= pdfHeight;

                while (heightLeft > 0) {
                    position = heightLeft - imgHeight;
                    pdf.addPage();
                    pdf.addImage(imgData, 'PNG', 0, position, pdfWidth, imgHeight);
                    heightLeft -= pdfHeight;
                }
                pdf.save(`${title}.pdf`);
            }
        } catch (e) {
            console.error(e);
            toast({ variant: 'destructive', title: 'Export Failed', description: `Could not export as ${format.toUpperCase()}.` });
        } finally {
            document.body.removeChild(printArea);
            setIsExporting(false);
        }
    };


    return (
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <Button variant="outline" size="sm" disabled={disabled || isExporting}>
                    {isExporting ? <Loader2 className="size-4 animate-spin" /> : <Download className="size-4" />}
                </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
                <DropdownMenuItem onClick={exportAsTxt} disabled={isExporting}>As Text (.txt)</DropdownMenuItem>
                <DropdownMenuItem onClick={() => renderAndCapture('pdf')} disabled={isExporting}>As PDF (.pdf)</DropdownMenuItem>
                <DropdownMenuItem onClick={exportAsDocx} disabled={isExporting}>As Word Doc (.docx)</DropdownMenuItem>
                <DropdownMenuItem onClick={() => renderAndCapture('png')} disabled={isExporting}>First Page as PNG (.png)</DropdownMenuItem>
            </DropdownMenuContent>
        </DropdownMenu>
    );
}

export function EditorClient() {
  const { user } = useUser();
  const firestore = useFirestore();
  const { toast } = useToast();

  const [activeDocument, setActiveDocument] = useState<UserDocument | null>(null);
  const [editorContent, setEditorContent] = useState('');
  const [selectedText, setSelectedText] = useState('');
  const [isSaving, setIsSaving] = useState(false);
  const [isCreating, setIsCreating] = useState(false);
  const [wordCountGoal, setWordCountGoal] = useState<number>(0);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const wordCount = useMemo(() => {
    return editorContent.trim() ? editorContent.trim().split(/\s+/).length : 0;
  }, [editorContent]);

  const readingTime = useMemo(() => {
    return Math.ceil(wordCount / 200); // Average reading speed: 200 words per minute
  }, [wordCount]);

  const progress = useMemo(() => {
    if (wordCountGoal <= 0) return 0;
    return Math.min(100, (wordCount / wordCountGoal) * 100);
  }, [wordCount, wordCountGoal]);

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
    setWordCountGoal(doc.wordCountGoal || 0);
  };

  const handleNewDocument = async () => {
    if (!user || !firestore) return;
    setIsCreating(true);
    try {
        const title = `Untitled Chapter ${documents ? documents.length + 1 : 1}`;
        const newDocRef = await createDocument(firestore, user.uid, { title, wordCountGoal: 0 });
        const newDoc: UserDocument = {
            id: newDocRef.id,
            userId: user.uid,
            title: title,
            content: '',
            wordCountGoal: 0,
            createdAt: new Date(),
            updatedAt: new Date(),
        };

        handleSelectDocument(newDoc);
        
        toast({
            title: "Chapter created",
            description: `"${title}" has been added and is ready for editing.`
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

  const handleGoalChange = (newGoal: number) => {
    setWordCountGoal(newGoal);
    if (user && activeDocument?.id) {
        updateDocumentGoal(firestore, user.uid, activeDocument.id, newGoal);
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

  const applyMarkdownFormat = useCallback((format: FormattingType) => {
    const textarea = textareaRef.current;
    if (!textarea) return;

    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;
    const selectedText = editorContent.substring(start, end);

    let newContent = '';
    let newCursorStart = start;
    let newCursorEnd = end;

    if (['bold', 'italic'].includes(format)) {
        const marker = format === 'bold' ? '**' : '_';
        newContent =
            editorContent.substring(0, start) +
            marker +
            selectedText +
            marker +
            editorContent.substring(end);
        newCursorStart = start + marker.length;
        newCursorEnd = end + marker.length;
    } else {
        let lineStart = start;
        while (lineStart > 0 && editorContent[lineStart - 1] !== '\n') {
            lineStart--;
        }
        
        const lineContent = editorContent.substring(lineStart, end);
        
        let prefix = '';
        switch(format) {
            case 'h1': prefix = '# '; break;
            case 'h2': prefix = '## '; break;
            case 'h3': prefix = '### '; break;
            case 'h4': prefix = '#### '; break;
            case 'ul': prefix = '- '; break;
            case 'ol': prefix = '1. '; break;
        }

        const currentPrefixMatch = lineContent.match(/^(#+\s|-\s|\d+\.\s)/);
        const currentPrefix = currentPrefixMatch ? currentPrefixMatch[0] : '';
        
        let finalLine;

        if (currentPrefix === prefix) { // Toggle off
            finalLine = lineContent.substring(currentPrefix.length);
            newContent = editorContent.substring(0, lineStart) + finalLine + editorContent.substring(end);
            newCursorStart = start - currentPrefix.length;
            newCursorEnd = end - currentPrefix.length;
        } else { // Toggle on or switch
            const textWithoutPrefix = lineContent.substring(currentPrefix.length);
            finalLine = prefix + textWithoutPrefix;
            newContent = editorContent.substring(0, lineStart) + finalLine + editorContent.substring(end);
            newCursorStart = start - currentPrefix.length + prefix.length;
            newCursorEnd = end - currentPrefix.length + prefix.length;
        }
    }

    setEditorContent(newContent);

    setTimeout(() => {
        textarea.focus();
        textarea.setSelectionRange(newCursorStart, newCursorEnd);
    }, 0);
  }, [editorContent]);

  const handleApplySuggestion = useCallback((suggestion: string) => {
    const textarea = textareaRef.current;
    if (!textarea) return;

    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;

    const newContent = 
        editorContent.substring(0, start) + 
        suggestion + 
        editorContent.substring(end);
    
    setEditorContent(newContent);
    toast({
        title: 'Suggestion Applied',
        description: 'The content has been updated with the AI suggestion.',
    });

    // Refocus and place cursor at the end of insertion
    setTimeout(() => {
        textarea.focus();
        const newCursorPos = start + suggestion.length;
        textarea.setSelectionRange(newCursorPos, newCursorPos);
    }, 0);
  }, [editorContent, toast]);
  
  const handleSelect = (event: React.SyntheticEvent<HTMLTextAreaElement>) => {
    const { selectionStart, selectionEnd } = event.currentTarget;
    setSelectedText(editorContent.substring(selectionStart, selectionEnd));
  };

  return (
    <div className="grid h-full flex-1 grid-cols-1 md:grid-cols-[280px_1fr_350px] lg:grid-cols-[320px_1fr_400px] gap-6">
      <div className="flex flex-col rounded-lg border bg-card text-card-foreground">
        <div className="p-4 border-b flex justify-between items-center">
            <h2 className="font-headline text-xl font-semibold flex items-center gap-2">
                <Book className="size-5" />
                Manuscript
            </h2>
            <div className="flex items-center gap-1">
                <ExportButton documents={documents} disabled={!documents || documents.length === 0} />
            </div>
        </div>
        <ManuscriptTree
            documents={documents}
            loading={docsLoading}
            error={docsError}
            activeDocumentId={activeDocument?.id}
            onSelectDocument={handleSelectDocument}
            onDeleteDocument={handleDeleteDocument}
            onNewDocument={handleNewDocument}
            isCreating={isCreating}
        />
      </div>
      <div className="relative flex flex-col">
        {activeDocument && (
            <>
                <div className="p-4 border-b rounded-t-lg bg-card flex justify-between items-center">
                    <div className="space-y-1">
                        <h3 className="font-headline text-lg font-semibold">{activeDocument.title}</h3>
                        <div className="flex items-center gap-4 text-xs text-muted-foreground">
                            <span className="flex items-center gap-1"><Type className="size-3" /> {wordCount} words</span>
                            <span className="flex items-center gap-1"><Clock className="size-3" /> {readingTime} min read</span>
                        </div>
                    </div>
                    {isSaving && <div className="flex items-center gap-2 text-sm text-muted-foreground"><Loader2 className="size-4 animate-spin" /> Saving...</div>}
                </div>
                <div className="p-4 border-b bg-card space-y-4">
                    <div className="flex items-center gap-4">
                        <div className="flex-1 space-y-2">
                            <div className="flex items-center justify-between text-xs">
                                <span className="flex items-center gap-1 text-muted-foreground">
                                    <Target className="size-3" /> Chapter Goal
                                </span>
                                <span className="font-medium">{wordCount} / {wordCountGoal || '—'} words ({Math.round(progress)}%)</span>
                            </div>
                            <Progress value={progress} className="h-1.5" />
                        </div>
                        <div className="w-24">
                            <Label htmlFor="goal" className="sr-only">Goal</Label>
                            <Input
                                id="goal"
                                type="number"
                                placeholder="Goal"
                                className="h-8 text-xs"
                                value={wordCountGoal || ''}
                                onChange={(e) => handleGoalChange(parseInt(e.target.value) || 0)}
                            />
                        </div>
                    </div>
                </div>
                <EditorToolbar onFormat={applyMarkdownFormat} />
                <Textarea
                    ref={textareaRef}
                    key={activeDocument.id}
                    value={editorContent}
                    onChange={(e) => setEditorContent(e.target.value)}
                    onSelect={handleSelect}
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
      <div className="rounded-lg border bg-card p-4 overflow-auto">
        <CopilotSidebar
            selection={selectedText}
            fullContent={editorContent}
            disabled={!activeDocument}
            onApplySuggestion={handleApplySuggestion}
        />
      </div>
    </div>
  );
}

                    

