'use server';

import { thematicRewriter, type ThematicRewriterInput, type ThematicRewriterOutput } from '@/ai/flows/thematic-rewriter';
import { z } from 'zod';

const ThematicRewriterInputSchema = z.object({
  storyContent: z.string().min(50, { message: 'Please provide at least 50 characters of story content for analysis.' }),
  desiredTheme: z.string().min(3, { message: 'Please specify a theme (at least 3 characters).' }),
  analysisFocus: z.enum([
    'Cause and Effect',
    'Vocabulary and Tone',
    'Plot Structure',
    'World-Building Consistency'
  ]),
  authorStyle: z.string().optional(),
});

export type FormState = {
  message: string;
  data: {
    input: ThematicRewriterInput;
    output: ThematicRewriterOutput;
  } | null;
  issues?: Record<string, string[] | undefined> | undefined;
};

export async function generateThematicRewrite(
  prevState: FormState,
  formData: FormData
): Promise<FormState> {
  const validatedFields = ThematicRewriterInputSchema.safeParse({
    storyContent: formData.get('storyContent'),
    desiredTheme: formData.get('desiredTheme'),
    analysisFocus: formData.get('analysisFocus'),
    authorStyle: formData.get('authorStyle'),
  });

  if (!validatedFields.success) {
    return {
      message: 'There was an error with your submission. Please check the fields below.',
      data: null,
      issues: validatedFields.error.flatten().fieldErrors,
    };
  }

  try {
    const result = await thematicRewriter(validatedFields.data as ThematicRewriterInput);
    if (!result || !result.thematicSummary) {
        return {
            message: 'The AI could not process your request. Please try again with a different input.',
            data: null
        }
    }
    return {
      message: 'Thematic analysis and rewrite completed!',
      data: {
        input: validatedFields.data,
        output: result
      },
    };
  } catch (error) {
    console.error('Thematic Rewriter Error:', error);
    return {
      message: 'An unexpected error occurred while communicating with the AI. Please try again later.',
      data: null,
    };
  }
}
