'use server';

import { generateVideoFromScene, type GenerateVideoFromSceneInput, type GenerateVideoFromSceneOutput } from '@/ai/flows/scene-to-video-generation';
import { z } from 'zod';

const GenerateVideoSchema = z.object({
  prompt: z.string().min(10, { message: 'A more descriptive prompt is required (at least 10 characters).' }),
  duration: z.coerce.number().int().min(2).max(8),
});

export type VideoGenerationState = {
  message: string;
  data: GenerateVideoFromSceneOutput | null;
  issues?: any;
}

export async function generateVideo(
  prevState: VideoGenerationState,
  formData: FormData
): Promise<VideoGenerationState> {
  const validatedFields = GenerateVideoSchema.safeParse({
    prompt: formData.get('prompt'),
    duration: formData.get('duration'),
  });

  if (!validatedFields.success) {
    return {
      message: 'Invalid input for video generation.',
      data: null,
      issues: validatedFields.error.flatten().fieldErrors,
    };
  }

  try {
    const result = await generateVideoFromScene({ 
        prompt: validatedFields.data.prompt,
        durationSeconds: validatedFields.data.duration,
    });
    if (!result || !result.videoDataUri) {
        return {
            message: 'The AI could not generate a video. Please try a different prompt.',
            data: null,
        }
    }
    return {
      message: 'Video generated successfully!',
      data: result,
    };
  } catch (error) {
    console.error('Scene to Video Generation Error:', error);
    let errorMessage = 'An unexpected error occurred while generating the video.';
    if (error instanceof Error) {
        errorMessage = error.message;
    }
    return {
      message: errorMessage,
      data: null,
    };
  }
}
