'use client';

import { Button } from '@/components/ui/button';
import { FileText, PlusCircle, Trash2, Loader2, AlertTriangle } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';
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
import type { UserDocument } from '@/lib/services/documents';

interface ManuscriptTreeProps {
    documents: UserDocument[] | null;
    loading: boolean;
    error: any;
    activeDocumentId?: string;
    onSelectDocument: (doc: UserDocument) => void;
    onDeleteDocument: (docId: string) => void;
    onNewDocument: () => void;
    isCreating: boolean;
}

export function ManuscriptTree({
    documents,
    loading,
    error,
    activeDocumentId,
    onSelectDocument,
    onDeleteDocument,
    onNewDocument,
    isCreating
}: ManuscriptTreeProps) {
    return (
        <div className="flex-1 overflow-auto p-2">
            {loading && (
                <div className="space-y-2 p-2">
                    <Skeleton className="h-8 w-full" />
                    <Skeleton className="h-8 w-full" />
                    <Skeleton className="h-8 w-4/5" />
                </div>
            )}
            {!loading && documents && documents.length > 0 && (
                 <div className="space-y-1">
                    {documents.map((doc) => (
                        <div key={doc.id} className="group flex items-center pr-2">
                            <Button
                                variant="ghost"
                                size="sm"
                                className={`w-full justify-start gap-2 ${
                                activeDocumentId === doc.id ? 'bg-primary/10 text-primary' : ''
                                }`}
                                onClick={() => onSelectDocument(doc as UserDocument)}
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
                                        <AlertDialogAction onClick={() => onDeleteDocument(doc.id!)} className="bg-destructive hover:bg-destructive/90">Delete</AlertDialogAction>
                                    </AlertDialogFooter>
                                </AlertDialogContent>
                            </AlertDialog>
                        </div>
                    ))}
                </div>
            )}
            {!loading && documents?.length === 0 && (
                <div className="text-center p-8 text-sm text-muted-foreground">
                    <p>Your manuscript is empty.</p>
                    <p>Start by creating a new chapter.</p>
                </div>
            )}
            {error && (
                 <div className="p-4 text-sm text-destructive flex items-center gap-2">
                    <AlertTriangle className="size-4 shrink-0" />
                    <p>Error loading manuscript.</p>
                </div>
            )}
             <div className="mt-4 px-2">
                <Button variant="outline" size="sm" className="w-full gap-2" onClick={onNewDocument} disabled={isCreating}>
                    {isCreating ? <Loader2 className="size-4 animate-spin" /> : <PlusCircle className="size-4" />}
                    New Chapter
                </Button>
            </div>
        </div>
    );
}
