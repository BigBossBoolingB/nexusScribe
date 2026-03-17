'use server';

import { worldAnvilCreation, type WorldAnvilCreationInput, type WorldAnvilCreationOutput } from '@/ai/flows/world-anvil-creation';
import { z } from 'zod';

const WorldAnvilCreationInputSchema = z.object({
  storyContext: z.string().min(10, { message: 'Please provide more context for your story (at least 10 characters).' }),
  locationType: z.string().min(3, { message: 'Please specify a location type (at least 3 characters).' }),
  keyElements: z.string().min(10, { message: 'Please describe some key elements (at least 10 characters).' }),
  parentWorldContext: z.string().optional(),
});

export type FormState = {
  message: string;
  data: {
    input: WorldAnvilCreationInput;
    output: WorldAnvilCreationOutput;
  } | null;
  issues?: Record<string, string[] | undefined> | undefined;
};

export async function generateWorld(
  prevState: FormState,
  formData: FormData
): Promise<FormState> {
  const validatedFields = WorldAnvilCreationInputSchema.safeParse({
    storyContext: formData.get('storyContext'),
    locationType: formData.get('locationType'),
    keyElements: formData.get('keyElements'),
    parentWorldContext: formData.get('parentWorldContext'),
  });

  if (!validatedFields.success) {
    return {
      message: 'There was an error with your submission. Please check the fields below.',
      data: null,
      issues: validatedFields.error.flatten().fieldErrors,
    };
  }

  try {
    const result = await worldAnvilCreation(validatedFields.data as WorldAnvilCreationInput);
    if (!result || !result.name) {
        return {
            message: 'The AI could not generate a world based on your input. Please try again with a more descriptive context.',
            data: null
        }
    }
    return {
      message: 'World generated successfully!',
      data: {
        input: validatedFields.data,
        output: result
      },
    };
  } catch (error) {
    console.error('World Anvil Error:', error);
    return {
      message: 'An unexpected error occurred while communicating with the AI. Please try again later.',
      data: null,
    };
  }
}
