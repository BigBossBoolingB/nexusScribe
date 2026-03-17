import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { ArrowRight, BrainCircuit, Feather, Globe, Layers, BookText, Shield, UploadCloud, Users, GalleryHorizontal, AudioLines, BookImage, MessageSquareQuote, Video } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { WelcomeGuide } from './_components/welcome-guide';

const tools = [
  {
    title: 'Manuscript Editor',
    description: 'A dynamic authoring workspace with a live AI co-pilot sidebar to assist your writing.',
    href: '/editor',
    icon: Feather,
    imageId: 'editor-bg',
  },
  {
    title: 'Character Forge',
    description: 'Generate rich, context-aware characters with detailed backstories.',
    href: '/character-forge',
    icon: Users,
    imageId: 'character-forge-bg',
  },
  {
    title: 'Plot Weaver',
    description: 'Structure your narrative with AI-powered plot generation tools.',
    href: '/plot-weaver',
    icon: BrainCircuit,
    imageId: 'plot-weaver-bg',
  },
  {
    title: 'World Anvil',
    description: 'Forge detailed worlds, from sprawling cities to entire kingdoms.',
    href: '/world-anvil',
    icon: Globe,
    imageId: 'world-anvil-bg',
  },
  {
    title: 'Narrative Analysis',
    description: "AI-powered style analysis. Get constructive feedback, identify clichés, and improve your writing based on your goals.",
    href: '/narrative-analysis',
    icon: BookText,
    imageId: 'narrative-analysis-bg',
  },
  {
    title: 'Content Ingestion',
    description: 'Upload your notes, images, or audio and let AI organize them.',
    href: '/ingestion',
    icon: UploadCloud,
    imageId: 'ingestion-bg',
  },
  {
    title: 'Thematic Rewriter',
    description: "Rewrite manuscripts in an author's style or to fit a new theme.",
    href: '/theme-generator',
    icon: Layers,
    imageId: 'theme-generator-bg',
  },
    {
    title: 'Audio Lab',
    description: 'Generate high-quality speech from text to hear character dialogues or create audiobook snippets.',
    href: '/audio-lab',
    icon: AudioLines,
    imageId: 'audio-lab-bg',
  },
  {
    title: 'Storyboard Canvas',
    description: 'Visually map out your scenes. The AI generates a shot-by-shot storyboard from your description.',
    href: '/storyboard-canvas',
    icon: GalleryHorizontal,
    imageId: 'storyboard-canvas-bg',
  },
  {
    title: 'Dialogue Doctor',
    description: "Get expert feedback on your dialogue. Improve pacing, subtext, and character voice.",
    href: '/dialogue-doctor',
    icon: MessageSquareQuote,
    imageId: 'dialogue-doctor-bg',
  },
  {
    title: 'Scene to Video',
    description: 'Generate a short video clip from a scene description using generative AI.',
    href: '/scene-to-video',
    icon: Video,
    imageId: 'scene-to-video-bg',
  },
  {
    title: 'Book Cover Generator',
    description: 'Design a professional book cover with AI. Provide your title and a prompt, and get a stunning visual.',
    href: '/book-cover',
    icon: BookImage,
    imageId: 'book-cover-bg',
  },
  {
    title: 'Orion Tech Status',
    description: 'Display complex system status from a JSON entity.',
    href: '/orion-tech',
    icon: Shield,
    imageId: 'orion-tech-bg',
  },
];

export default function DashboardPage() {
  return (
    <div className="flex flex-col gap-8">
      <header className="space-y-2">
        <h1 className="font-headline text-4xl font-bold tracking-tight md:text-5xl">Welcome to Nexus Scribe</h1>
        <p className="text-lg text-muted-foreground">The future of storytelling is here. What will you create today?</p>
      </header>
      <main>
        <WelcomeGuide />
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {tools.map((tool) => {
            const placeholder = PlaceHolderImages.find((p) => p.id === tool.imageId);
            return (
              <Link key={tool.title} href={tool.href} className="group flex">
                <Card className="flex h-full w-full flex-col overflow-hidden transition-all group-hover:-translate-y-1 group-hover:shadow-lg group-hover:shadow-primary/20">
                  <div className="relative h-48 w-full">
                    {placeholder && (
                       <Image
                         src={placeholder.imageUrl}
                         alt={placeholder.description}
                         data-ai-hint={placeholder.imageHint}
                         fill
                         className="object-cover transition-transform group-hover:scale-105"
                       />
                    )}
                     <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />
                  </div>
                  <CardHeader className="relative -mt-12 px-6 pt-4">
                    <CardTitle className="font-headline text-2xl flex items-center gap-3">
                        <span className="flex size-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                          <tool.icon className="size-6" />
                        </span>
                        {tool.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="flex-1 px-6">
                    <CardDescription>{tool.description}</CardDescription>
                  </CardContent>
                  <CardFooter className="px-6 pb-6">
                      <Button variant="ghost" className="p-0 text-primary group-hover:underline">
                          Open Tool <ArrowRight className="ml-2 size-4" />
                      </Button>
                  </CardFooter>
                </Card>
              </Link>
            );
          })}
        </div>
      </main>
    </div>
  );
}
