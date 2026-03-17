'use client';

import { useMemo } from 'react';
import { useUser, useFirestore, useCollection } from '@/firebase';
import { collection, query, orderBy } from 'firebase/firestore';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Loader2, AlertTriangle, Users, BookOpen, Heart, Trash2, Layers, Sparkles, Zap, ArrowRight, Camera, Quote, BookImage as BookImageIcon } from 'lucide-react';
import Link from 'next/link';
import { Skeleton } from '@/components/ui/skeleton';
import { Badge } from '@/components/ui/badge';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { deleteGeneratedContent } from '@/lib/services/collection';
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
import { Separator } from '@/components/ui/separator';
import Image from 'next/image';

function CharacterForgeContent({ content }: { content: any }) {
    const firestore = useFirestore();
    const { user } = useUser();
    const { toast } = useToast();

    const handleDelete = () => {
        if (!user) return;
        deleteGeneratedContent(firestore, user.uid, content.id);
        toast({
            title: 'Content Deleted',
            description: 'The item has been removed from your collection.',
        })
    }

    return (
        <Card className="flex flex-col">
             <CardHeader>
                <div className="flex justify-between items-start">
                    <div>
                        <Badge variant="secondary">{content.sourceTool}</Badge>
                        <CardTitle className="font-headline text-2xl mt-2">Character Set</CardTitle>
                        <CardDescription>Generated on {new Date(content.createdAt?.toDate()).toLocaleDateString()}</CardDescription>
                    </div>
                     <AlertDialog>
                        <AlertDialogTrigger asChild>
                            <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-destructive">
                                <Trash2 className="size-4" />
                            </Button>
                        </AlertDialogTrigger>
                        <AlertDialogContent>
                            <AlertDialogHeader>
                                <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                                <AlertDialogDescription>
                                    This action cannot be undone. This will permanently delete this item from your collection.
                                </AlertDialogDescription>
                            </AlertDialogHeader>
                            <AlertDialogFooter>
                                <AlertDialogCancel>Cancel</AlertDialogCancel>
                                <AlertDialogAction onClick={handleDelete} className="bg-destructive hover:bg-destructive/90">Delete</AlertDialogAction>
                            </AlertDialogFooter>
                        </AlertDialogContent>
                    </AlertDialog>
                </div>
            </CardHeader>
            <CardContent>
                <Accordion type="multiple" className="w-full space-y-4">
                    {content.output.characters.map((char: any, index: number) => (
                        <AccordionItem key={index} value={`char-${index}`} className="rounded-lg border bg-secondary/30 px-4">
                             <AccordionTrigger className="py-4 text-lg font-headline hover:no-underline">
                                {char.name}
                            </AccordionTrigger>
                            <AccordionContent className="pb-4">
                               <div className="flex flex-col gap-4">
                                <p className="text-muted-foreground text-sm">{char.description}</p>
                                <div className="space-y-1">
                                    <h4 className="font-semibold text-sm">Personality Traits</h4>
                                    <div className="flex flex-wrap gap-2">
                                        {char.personalityTraits.map((trait: string, i: number) => <Badge key={i} variant="outline">{trait}</Badge>)}
                                    </div>
                                  </div>
                                  <div className="prose prose-sm dark:prose-invert">
                                    <h4 className="font-semibold text-sm">Backstory</h4>
                                    <p>{char.backstory}</p>
                                  </div>
                                  {char.relationships && char.relationships.length > 0 && (
                                     <div>
                                        <h4 className="font-semibold text-sm mb-2">Relationships</h4>
                                        <ul className="space-y-3">
                                            {char.relationships.map((rel: any, i: number) => (
                                                <li key={i} className="flex items-start gap-3">
                                                    <Heart className="size-4 mt-1 shrink-0 text-primary" />
                                                    <div>
                                                        <p className="font-semibold text-sm">{rel.targetCharacterName} <span className="text-xs font-normal text-muted-foreground">({rel.relationshipType})</span></p>
                                                        <p className="text-xs text-muted-foreground">{rel.dynamic}</p>
                                                    </div>
                                                </li>
                                            ))}
                                        </ul>
                                     </div>
                                  )}
                               </div>
                            </AccordionContent>
                        </AccordionItem>
                    ))}
                </Accordion>
            </CardContent>
        </Card>
    )
}

function PlotWeaverContent({ content }: { content: any }) {
    const firestore = useFirestore();
    const { user } = useUser();
    const { toast } = useToast();

    const handleDelete = () => {
        if (!user) return;
        deleteGeneratedContent(firestore, user.uid, content.id);
        toast({
            title: 'Content Deleted',
            description: 'The item has been removed from your collection.',
        })
    }

    return (
        <Card className="flex flex-col">
            <CardHeader>
                <div className="flex justify-between items-start">
                    <div>
                        <Badge variant="secondary">{content.sourceTool}</Badge>
                        <CardTitle className="font-headline text-2xl mt-2">{content.output.title}</CardTitle>
                        <CardDescription>Generated on {new Date(content.createdAt?.toDate()).toLocaleDateString()}</CardDescription>
                    </div>
                    <AlertDialog>
                        <AlertDialogTrigger asChild>
                            <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-destructive">
                                <Trash2 className="size-4" />
                            </Button>
                        </AlertDialogTrigger>
                        <AlertDialogContent>
                            <AlertDialogHeader>
                                <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                                <AlertDialogDescription>
                                    This action cannot be undone. This will permanently delete this item from your collection.
                                </AlertDialogDescription>
                            </AlertDialogHeader>
                            <AlertDialogFooter>
                                <AlertDialogCancel>Cancel</AlertDialogCancel>
                                <AlertDialogAction onClick={handleDelete} className="bg-destructive hover:bg-destructive/90">Delete</AlertDialogAction>
                            </AlertDialogFooter>
                        </AlertDialogContent>
                    </AlertDialog>
                </div>
            </CardHeader>
            <CardContent>
                <p className="text-sm text-muted-foreground mb-4">{content.output.summary}</p>
                 <Accordion type="single" collapsible className="w-full space-y-2">
                    {content.output.plotPoints.map((point: any, index: number) => (
                        <AccordionItem key={index} value={point.title} className="rounded-lg border bg-secondary/30 px-4">
                            <AccordionTrigger className="py-4 text-left font-headline text-base hover:no-underline">
                                {index + 1}. {point.title}
                            </AccordionTrigger>
                            <AccordionContent className="prose prose-sm dark:prose-invert pb-4">
                                {point.description}
                            </AccordionContent>
                        </AccordionItem>
                    ))}
                </Accordion>
            </CardContent>
        </Card>
    );
}

function WorldAnvilContent({ content }: { content: any }) {
    const firestore = useFirestore();
    const { user } = useUser();
    const { toast } = useToast();

    const handleDelete = () => {
        if (!user) return;
        deleteGeneratedContent(firestore, user.uid, content.id);
        toast({
            title: 'Content Deleted',
            description: 'The item has been removed from your collection.',
        })
    }

    return (
        <Card className="flex flex-col">
             <CardHeader>
                <div className="flex justify-between items-start">
                    <div>
                        <Badge variant="secondary">{content.sourceTool}</Badge>
                        <CardTitle className="font-headline text-2xl mt-2">{content.output.name}</CardTitle>
                        <CardDescription>Generated on {new Date(content.createdAt?.toDate()).toLocaleDateString()}</CardDescription>
                    </div>
                     <AlertDialog>
                        <AlertDialogTrigger asChild>
                            <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-destructive">
                                <Trash2 className="size-4" />
                            </Button>
                        </AlertDialogTrigger>
                        <AlertDialogContent>
                            <AlertDialogHeader>
                                <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                                <AlertDialogDescription>
                                    This action cannot be undone. This will permanently delete this item from your collection.
                                </AlertDialogDescription>
                            </AlertDialogHeader>
                            <AlertDialogFooter>
                                <AlertDialogCancel>Cancel</AlertDialogCancel>
                                <AlertDialogAction onClick={handleDelete} className="bg-destructive hover:bg-destructive/90">Delete</AlertDialogAction>
                            </AlertDialogFooter>
                        </AlertDialogContent>
                    </AlertDialog>
                </div>
            </CardHeader>
            <CardContent>
                <p className="text-sm text-muted-foreground mb-4">{content.output.description}</p>
                <div className="grid gap-4">
                    <Accordion type="multiple" className="w-full space-y-4" defaultValue={['history']}>
                        <AccordionItem value="history" className="rounded-lg border bg-secondary/30 px-4">
                            <AccordionTrigger className="py-4 font-headline text-base hover:no-underline">History</AccordionTrigger>
                            <AccordionContent className="prose prose-sm dark:prose-invert pb-4">{content.output.history}</AccordionContent>
                        </AccordionItem>
                        <AccordionItem value="culture" className="rounded-lg border bg-secondary/30 px-4">
                            <AccordionTrigger className="py-4 font-headline text-base hover:no-underline">Culture</AccordionTrigger>
                            <AccordionContent className="prose prose-sm dark:prose-invert pb-4">{content.output.culture}</AccordionContent>
                        </AccordionItem>
                         <AccordionItem value="geography" className="rounded-lg border bg-secondary/30 px-4">
                            <AccordionTrigger className="py-4 font-headline text-base hover:no-underline">Geography</AccordionTrigger>
                            <AccordionContent className="prose prose-sm dark:prose-invert pb-4">{content.output.geography}</AccordionContent>
                        </AccordionItem>
                    </Accordion>
                    <div>
                        <h4 className="font-headline text-base mb-2">Key Locations</h4>
                        <ul className="space-y-2">
                        {content.output.keyLocations.map((loc: any, i: number) => (
                             <li key={i} className="text-sm rounded-md border p-3">
                                <p className="font-semibold">{loc.name}</p>
                                <p className="text-muted-foreground">{loc.description}</p>
                            </li>
                        ))}
                        </ul>
                    </div>
                </div>
            </CardContent>
        </Card>
    );
}

function ThematicRewriterContent({ content }: { content: any }) {
    const firestore = useFirestore();
    const { user } = useUser();
    const { toast } = useToast();

    const handleDelete = () => {
        if (!user) return;
        deleteGeneratedContent(firestore, user.uid, content.id);
        toast({
            title: 'Content Deleted',
            description: 'The item has been removed from your collection.',
        })
    }

    return (
        <Card className="flex flex-col">
            <CardHeader>
                <div className="flex justify-between items-start">
                    <div>
                        <Badge variant="secondary">{content.sourceTool}</Badge>
                        <CardTitle className="font-headline text-2xl mt-2">
                            Thematic Rewrite: <span className="text-primary">{content.input.desiredTheme}</span>
                        </CardTitle>
                        <CardDescription>Generated on {new Date(content.createdAt?.toDate()).toLocaleDateString()}</CardDescription>
                    </div>
                    <AlertDialog>
                        <AlertDialogTrigger asChild>
                            <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-destructive">
                                <Trash2 className="size-4" />
                            </Button>
                        </AlertDialogTrigger>
                        <AlertDialogContent>
                            <AlertDialogHeader>
                                <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                                <AlertDialogDescription>
                                    This action cannot be undone. This will permanently delete this item from your collection.
                                </AlertDialogDescription>
                            </AlertDialogHeader>
                            <AlertDialogFooter>
                                <AlertDialogCancel>Cancel</AlertDialogCancel>
                                <AlertDialogAction onClick={handleDelete} className="bg-destructive hover:bg-destructive/90">Delete</AlertDialogAction>
                            </AlertDialogFooter>
                        </AlertDialogContent>
                    </AlertDialog>
                </div>
            </CardHeader>
            <CardContent className="space-y-6">
                <div>
                    <h3 className="font-headline text-lg mb-2">Thematic Summary</h3>
                    <p className="text-sm text-muted-foreground">{content.output.thematicSummary}</p>
                </div>
                <div>
                    <h3 className="font-headline text-lg mb-2 flex items-center gap-2"><Sparkles className="size-5 text-primary" /> AI Writing Suggestions</h3>
                    <div className="flex flex-wrap gap-2">
                        {content.output.writingSuggestions.map((suggestion: string, i: number) => (
                            <Badge key={i} variant="outline">{suggestion}</Badge>
                        ))}
                    </div>
                </div>
                <div>
                    <h3 className="font-headline text-lg mb-4">Rewritten Plot Points</h3>
                    <div className="space-y-6">
                        {content.output.rewrittenPlot.map((point: any, index: number) => (
                             <Card key={index} className="overflow-hidden bg-secondary/30">
                                <CardHeader>
                                   <CardTitle className="text-md font-semibold">Event Rewrite #{index + 1}</CardTitle>
                                </CardHeader>
                                <CardContent className="grid gap-4">
                                    <div>
                                        <h4 className="font-semibold text-sm mb-2 text-muted-foreground">Original Event</h4>
                                        <p className="text-sm p-3 rounded-md bg-background/50 border">{point.originalEvent}</p>
                                    </div>
                                    <div className="flex justify-center">
                                        <ArrowRight className="size-5 text-primary rotate-90 sm:rotate-0" />
                                    </div>
                                    <div>
                                        <h4 className="font-semibold text-sm mb-2 text-muted-foreground">Revised Event</h4>
                                        <p className="text-sm p-3 rounded-md bg-primary/10 border border-primary/50 text-primary-foreground/90">{point.revisedEvent}</p>
                                    </div>
                                    <Separator />
                                    <div>
                                        <h4 className="font-semibold text-sm mb-2 flex items-center gap-2"><Zap className="size-4" /> Justification</h4>
                                        <p className="text-sm text-muted-foreground italic">"{point.justification}"</p>
                                    </div>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                </div>
            </CardContent>
        </Card>
    );
}

function StoryboardCanvasContent({ content }: { content: any }) {
    const firestore = useFirestore();
    const { user } = useUser();
    const { toast } = useToast();

    const handleDelete = () => {
        if (!user) return;
        deleteGeneratedContent(firestore, user.uid, content.id);
        toast({
            title: 'Content Deleted',
            description: 'The storyboard has been removed from your collection.',
        })
    }

    return (
        <Card className="flex flex-col">
             <CardHeader>
                <div className="flex justify-between items-start">
                    <div>
                        <Badge variant="secondary">{content.sourceTool}</Badge>
                        <CardTitle className="font-headline text-2xl mt-2">Storyboard</CardTitle>
                        <CardDescription>
                            From scene: "{content.input.sceneDescription.substring(0, 100)}..."
                            <br/>
                            Generated on {new Date(content.createdAt?.toDate()).toLocaleDateString()}
                        </CardDescription>
                    </div>
                     <AlertDialog>
                        <AlertDialogTrigger asChild>
                            <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-destructive">
                                <Trash2 className="size-4" />
                            </Button>
                        </AlertDialogTrigger>
                        <AlertDialogContent>
                            <AlertDialogHeader>
                                <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                                <AlertDialogDescription>
                                    This action cannot be undone. This will permanently delete this item from your collection.
                                </AlertDialogDescription>
                            </AlertDialogHeader>
                            <AlertDialogFooter>
                                <AlertDialogCancel>Cancel</AlertDialogCancel>
                                <AlertDialogAction onClick={handleDelete} className="bg-destructive hover:bg-destructive/90">Delete</AlertDialogAction>
                            </AlertDialogFooter>
                        </AlertDialogContent>
                    </AlertDialog>
                </div>
            </CardHeader>
            <CardContent>
                 <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {content.output.panels.map((panel: any, index: number) => (
                    <Card key={index} className="flex flex-col bg-secondary/30">
                        <CardHeader>
                            <CardTitle className="flex items-center justify-between">
                                <span className="font-headline">Panel {panel.panelNumber}</span>
                                <Badge variant="secondary" className="flex items-center gap-1.5">
                                    <Camera className="size-3" />
                                    {panel.cameraShot}
                                </Badge>
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="flex-1 flex flex-col">
                        <div className="space-y-4">
                            <p className="text-sm text-muted-foreground">{panel.visualDescription}</p>
                            {panel.dialogue && (
                            <blockquote className="border-l-2 border-primary pl-3 italic text-sm flex items-start gap-2">
                                <Quote className="size-4 shrink-0 text-primary/50" />
                                <span>{panel.dialogue}</span>
                            </blockquote>
                            )}
                        </div>
                        </CardContent>
                    </Card>
                    ))}
                </div>
            </CardContent>
        </Card>
    )
}

function BookCoverContent({ content }: { content: any }) {
    const firestore = useFirestore();
    const { user } = useUser();
    const { toast } = useToast();

    const handleDelete = () => {
        if (!user) return;
        deleteGeneratedContent(firestore, user.uid, content.id);
        toast({
            title: 'Content Deleted',
            description: 'The book cover has been removed from your collection.',
        })
    }

    return (
        <Card className="flex flex-col">
             <CardHeader>
                <div className="flex justify-between items-start">
                    <div>
                        <Badge variant="secondary">{content.sourceTool}</Badge>
                        <CardTitle className="font-headline text-2xl mt-2 flex items-center gap-2">
                            <BookImageIcon className="size-6" /> Book Cover
                        </CardTitle>
                        <CardDescription>
                            Generated on {new Date(content.createdAt?.toDate()).toLocaleDateString()}
                        </CardDescription>
                    </div>
                     <AlertDialog>
                        <AlertDialogTrigger asChild>
                            <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-destructive">
                                <Trash2 className="size-4" />
                            </Button>
                        </AlertDialogTrigger>
                        <AlertDialogContent>
                            <AlertDialogHeader>
                                <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                                <AlertDialogDescription>
                                    This action cannot be undone. This will permanently delete this item from your collection.
                                </AlertDialogDescription>
                            </AlertDialogHeader>
                            <AlertDialogFooter>
                                <AlertDialogCancel>Cancel</AlertDialogCancel>
                                <AlertDialogAction onClick={handleDelete} className="bg-destructive hover:bg-destructive/90">Delete</AlertDialogAction>
                            </AlertDialogFooter>
                        </AlertDialogContent>
                    </AlertDialog>
                </div>
            </CardHeader>
            <CardContent>
                <div className="grid md:grid-cols-[1fr_2fr] gap-6">
                    <div className="aspect-[2/3] w-full rounded-lg bg-secondary flex items-center justify-center overflow-hidden border">
                        <Image
                            src={content.output.imageDataUri}
                            alt="AI generated book cover"
                            width={500}
                            height={750}
                            className="object-contain h-full w-full"
                        />
                    </div>
                    <div className="space-y-4">
                         <div>
                            <h3 className="font-semibold">Title</h3>
                            <p className="text-muted-foreground">{content.input.title}</p>
                        </div>
                        {content.input.author && (
                             <div>
                                <h3 className="font-semibold">Author</h3>
                                <p className="text-muted-foreground">{content.input.author}</p>
                            </div>
                        )}
                         <div>
                            <h3 className="font-semibold">Style Prompt</h3>
                            <p className="text-muted-foreground italic">"{content.input.stylePrompt}"</p>
                        </div>
                    </div>
                </div>
            </CardContent>
        </Card>
    )
}

export function MyCollectionClient() {
  const { user, loading: userLoading } = useUser();
  const firestore = useFirestore();

  const contentQuery = useMemo(() => {
    if (!user) return null;
    return query(collection(firestore, 'users', user.uid, 'generatedContent'), orderBy('createdAt', 'desc'));
  }, [user, firestore]);

  const { data: contents, loading: contentsLoading, error } = useCollection(contentQuery);

  if (userLoading) {
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Skeleton className="h-64" />
            <Skeleton className="h-64" />
            <Skeleton className="h-64" />
        </div>
    )
  }

  if (!user) {
    return (
      <div className="flex flex-col items-center justify-center rounded-lg border-2 border-dashed bg-card p-12 text-center">
        <h3 className="text-xl font-semibold">Login to View Your Collection</h3>
        <p className="mt-2 text-sm text-muted-foreground">
          You need to be signed in to save and view your generated content.
        </p>
        <Button asChild className="mt-4">
          <Link href="/login">Login</Link>
        </Button>
      </div>
    );
  }

  if (contentsLoading) {
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Skeleton className="h-64" />
            <Skeleton className="h-64" />
            <Skeleton className="h-64" />
        </div>
    )
  }

  if (error) {
    return (
        <div className="flex items-center justify-center rounded-lg border border-destructive/50 bg-destructive/10 p-4 text-destructive">
             <AlertTriangle className="mr-2 size-4" />
             <p>Error fetching your collection: {error.message}</p>
        </div>
    )
  }

  if (contents && contents.length === 0) {
    return (
        <div className="flex flex-col items-center justify-center rounded-lg border-2 border-dashed bg-card p-12 text-center">
            <h3 className="text-xl font-semibold">Your Collection is Empty</h3>
            <p className="mt-2 text-sm text-muted-foreground">
              Start creating content with the AI tools to build your collection.
            </p>
            <Button asChild className="mt-4" variant="outline">
              <Link href="/">Explore Tools</Link>
            </Button>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 gap-6">
        {contents?.map((content) => {
            switch(content.sourceTool) {
                case 'CharacterForge':
                    return <CharacterForgeContent key={content.id} content={content} />
                case 'PlotWeaver':
                    return <PlotWeaverContent key={content.id} content={content} />
                case 'WorldAnvil':
                    return <WorldAnvilContent key={content.id} content={content} />
                case 'ThematicRewriter':
                    return <ThematicRewriterContent key={content.id} content={content} />
                case 'StoryboardCanvas':
                    return <StoryboardCanvasContent key={content.id} content={content} />
                case 'BookCover':
                    return <BookCoverContent key={content.id} content={content} />
                default:
                    return null;
            }
        })}
    </div>
  );
}
