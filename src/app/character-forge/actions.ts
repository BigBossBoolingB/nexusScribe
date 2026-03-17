'use server';

import { characterForgeCreation, type CharacterForgeCreationInput, type CharacterForgeCreationOutput } from '@/ai/flows/character-forge-creation';
import { z } from 'zod';

const CharacterForgeCreationInputSchema = z.object({
  storyContext: z.string().min(10, { message: 'Please provide more context for your story (at least 10 characters).' }),
  characterArchetype: z.string().min(3, { message: 'Please describe the archetype (at least 3 characters).' }),
  characterPrompt: z.string().optional(),
  numCharacters: z.coerce.number().int().min(1, { message: 'Please generate at least 1 character.' }).max(5, { message: 'You can generate a maximum of 5 characters at a time.' }),
});

export type FormState = {
  message: string;
  data: {
    input: CharacterForgeCreationInput;
    output: CharacterForgeCreationOutput;
  } | null;
  issues?: Record<string, string[] | undefined> | undefined;
};

export async function generateCharacters(
  prevState: FormState,
  formData: FormData
): Promise<FormState> {
  const validatedFields = CharacterForgeCreationInputSchema.safeParse({
    storyContext: formData.get('storyContext'),
    characterArchetype: formData.get('characterArchetype'),
    characterPrompt: formData.get('characterPrompt'),
    numCharacters: formData.get('numCharacters'),
  });

  if (!validatedFields.success) {
    return {
      message: 'There was an error with your submission. Please check the fields below.',
      data: null,
      issues: validatedFields.error.flatten().fieldErrors,
    };
  }

  try {
    const result = await characterForgeCreation(validatedFields.data);
    if (!result || !result.characters || result.characters.length === 0) {
        return {
            message: 'The AI could not generate characters based on your input. Please try again with a more descriptive context.',
            data: null
        }
    }
    return {
      message: 'Characters generated successfully!',
      data: {
        input: validatedFields.data,
        output: result
      },
    };
  } catch (error) {
    console.error('Character Forge Error:', error);
    return {
      message: 'An unexpected error occurred while communicating with the AI. Please try again later.',
      data: null,
    };
  }
}
