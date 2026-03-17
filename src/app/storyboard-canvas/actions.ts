'use server';

import { storyboardCanvasGeneration, type StoryboardCanvasGenerationInput, type StoryboardCanvasGenerationOutput } from '@/ai/flows/storyboard-canvas-generation';
import { z } from 'zod';

const StoryboardInputSchema = z.object({
  sceneDescription: z.string().min(20, { message: 'Please provide a more detailed scene description (at least 20 characters).' }),
});

export type FormState = {
  message: string;
  data: {
    input: StoryboardCanvasGenerationInput;
    output: StoryboardCanvasGenerationOutput;
  } | null;
  issues?: string[];
};

export async function generateStoryboard(
  prevState: FormState,
  formData: FormData
): Promise<FormState> {
  const validatedFields = StoryboardInputSchema.safeParse({
    sceneDescription: formData.get('sceneDescription'),
  });

  if (!validatedFields.success) {
    const issues = validatedFields.error.flatten().fieldErrors.sceneDescription;
    return {
      message: issues?.[0] || 'There was an error with your submission.',
      data: null,
      issues: issues,
    };
  }

  try {
    const result = await storyboardCanvasGeneration(validatedFields.data as StoryboardCanvasGenerationInput);
    if (!result || !result.panels || result.panels.length === 0) {
        return {
            message: 'The AI could not generate a storyboard for this scene. Please try again with a more descriptive idea.',
            data: null
        }
    }
    return {
      message: 'Storyboard generated successfully!',
      data: {
        input: validatedFields.data,
        output: result
      },
    };
  } catch (error) {
    console.error('Storyboard Canvas Error:', error);
    return {
      message: 'An unexpected error occurred while communicating with the AI. Please try again later.',
      data: null,
    };
  }
}
