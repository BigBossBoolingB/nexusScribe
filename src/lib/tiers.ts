import type { LucideIcon } from 'lucide-react';
import { Feather, Users, BrainCircuit, Globe, BookText, UploadCloud, Layers, AudioLines, GalleryHorizontal, MessageSquareQuote, Video, BookImage, Shield, Library, LayoutDashboard, Gem } from 'lucide-react';

export type Tier = 'free' | 'creator' | 'pro';

export type TierData = {
    name: string;
    price: string;
    priceId?: string; // Stripe Price ID
    description: string;
    features: string[];
};

export type Feature = {
  id: string; // route path
  title: string;
  description: string;
  icon: LucideIcon;
  tiers: Tier[]; // Tiers that can access this feature
  href: string;
  imageId?: string;
};

export const tiers: Record<Tier, TierData> = {
  free: {
    name: 'Free',
    price: '$0',
    description: 'For hobbyists and beginners to explore core features.',
    features: ['Basic Manuscript Editor', 'AI Co-pilot (limited)', 'Character Forge', 'Save & View Your Work'],
  },
  creator: {
    name: 'Creator',
    price: '$19.99',
    priceId: process.env.STRIPE_CREATOR_TIER_PRICE_ID,
    description: 'For dedicated writers who need advanced world-building and narrative tools.',
    features: ['All Free features, plus:', 'Plot Weaver', 'World Anvil', 'Narrative Analysis', 'Content Ingestion', 'Thematic Rewriter', 'Dialogue Doctor', 'Storyboard Canvas', 'Book Cover Generator'],
  },
  pro: {
    name: 'Pro',
    price: '$39.99',
    priceId: process.env.STRIPE_PRO_TIER_PRICE_ID,
    description: 'For professionals who want to leverage cutting-edge multimedia generation.',
    features: ['All Creator features, plus:', 'Audio Lab (Text-to-Speech)', 'Scene to Video Generation', 'Highest priority AI access'],
  },
};

export const features: Feature[] = [
  // Workspace
  { id: '/', href: '/', title: 'Dashboard', description: '', icon: LayoutDashboard, tiers: ['free', 'creator', 'pro'] },
  { id: '/editor', href: '/editor', title: 'Manuscript Editor', description: 'A dynamic authoring workspace with a live AI co-pilot sidebar to assist your writing.', icon: Feather, tiers: ['free', 'creator', 'pro'], imageId: 'editor-bg' },
  { id: '/my-collection', href: '/my-collection', title: 'My Collection', description: 'A repository of your saved AI-generated content and personal documents.', icon: Library, tiers: ['free', 'creator', 'pro'] },
  
  // Free tier tools
  { id: '/character-forge', href: '/character-forge', title: 'Character Forge', description: 'Generate rich, context-aware characters with detailed backstories.', icon: Users, tiers: ['free', 'creator', 'pro'], imageId: 'character-forge-bg' },
  
  // Creator tier tools
  { id: '/plot-weaver', href: '/plot-weaver', title: 'Plot Weaver', description: 'Structure your narrative with AI-powered plot generation tools.', icon: BrainCircuit, tiers: ['creator', 'pro'], imageId: 'plot-weaver-bg' },
  { id: '/world-anvil', href: '/world-anvil', title: 'World Anvil', description: 'Forge detailed worlds, from sprawling cities to entire kingdoms.', icon: Globe, tiers: ['creator', 'pro'], imageId: 'world-anvil-bg' },
  { id: '/narrative-analysis', href: '/narrative-analysis', title: 'Narrative Analysis', description: "AI-powered style analysis. Get constructive feedback, identify clichés, and improve your writing based on your goals.", icon: BookText, tiers: ['creator', 'pro'], imageId: 'narrative-analysis-bg' },
  { id: '/ingestion', href: '/ingestion', title: 'Content Ingestion', description: 'Upload your notes, images, or audio and let AI organize them.', icon: UploadCloud, tiers: ['creator', 'pro'], imageId: 'ingestion-bg' },
  { id: '/theme-generator', href: '/theme-generator', title: 'Thematic Rewriter', description: "Rewrite manuscripts in an author's style or to fit a new theme.", icon: Layers, tiers: ['creator', 'pro'], imageId: 'theme-generator-bg' },
  { id: '/dialogue-doctor', href: '/dialogue-doctor', title: 'Dialogue Doctor', description: "Get expert feedback on your dialogue. Improve pacing, subtext, and character voice.", icon: MessageSquareQuote, tiers: ['creator', 'pro'], imageId: 'dialogue-doctor-bg' },
  { id: '/storyboard-canvas', href: '/storyboard-canvas', title: 'Storyboard Canvas', description: 'Visually map out your scenes. The AI generates a shot-by-shot storyboard from your description.', icon: GalleryHorizontal, tiers: ['creator', 'pro'], imageId: 'storyboard-canvas-bg' },
  { id: '/book-cover', href: '/book-cover', title: 'Book Cover Generator', description: 'Design a professional book cover with AI. Provide your title and a prompt, and get a stunning visual.', icon: BookImage, tiers: ['creator', 'pro'], imageId: 'book-cover-bg' },

  // Pro tier tools
  { id: '/audio-lab', href: '/audio-lab', title: 'Audio Lab', description: 'Generate high-quality speech from text to hear character dialogues or create audiobook snippets.', icon: AudioLines, tiers: ['pro'], imageId: 'audio-lab-bg' },
  { id: '/scene-to-video', href: '/scene-to-video', title: 'Scene to Video', description: 'Generate a short video clip from a scene description using generative AI.', icon: Video, tiers: ['pro'], imageId: 'scene-to-video-bg' },

  // Hidden/internal for now
  { id: '/orion-tech', href: '/orion-tech', title: 'Orion Tech Status', description: 'Display complex system status from a JSON entity.', icon: Shield, tiers: ['free', 'creator', 'pro'], imageId: 'orion-tech-bg' },
];

export const hasAccess = (userTier: Tier | undefined, featureTiers: Tier[]): boolean => {
    if (!userTier) return featureTiers.includes('free'); // Default to free access if user tier is not loaded
    if (userTier === 'pro') return true; // Pro has access to everything
    if (userTier === 'creator') return featureTiers.includes('free') || featureTiers.includes('creator');
    return featureTiers.includes('free');
};
