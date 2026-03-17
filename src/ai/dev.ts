'use server';
import { config } from 'dotenv';
config();

import '@/ai/flows/narrative-analysis-feedback.ts';
import '@/ai/flows/plot-weaver-structuring.ts';
import '@/ai/flows/plot-weaver-what-if.ts';
import '@/ai/flows/character-forge-creation.ts';
import '@/ai/flows/ai-writing-copilot-suggestions.ts';
import '@/ai/flows/ingestion-indexing-and-tagging.ts';
import '@/ai/flows/world-anvil-creation.ts';
import '@/ai/flows/thematic-rewriter.ts';
import '@/ai/flows/storyboard-canvas-generation.ts';
import '@/ai/flows/audio-lab-tts.ts';
import '@/ai/flows/text-to-image-generation.ts';
import '@/ai/flows/dialogue-doctor.ts';
import '@/ai/flows/scene-to-video-generation.ts';
