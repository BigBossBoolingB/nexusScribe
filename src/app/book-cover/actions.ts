'use server';

import { generateImageFromPrompt, type GenerateImageFromPromptOutput } from '@/ai/flows/text-to-image-generation';
import { z } from 'zod';

const GenerateCoverSchema = z.object({
  title: z.string().min(1, { message: 'A book title is required.' }),
  author: z.string().optional(),
  stylePrompt: z.string().min(3, { message: 'A style prompt is required.' }),
});

// Input type for saving
type BookCoverInput = z.infer<typeof GenerateCoverSchema>;


export type CoverGenerationState = {
  message: string;
  data: {
    input: BookCoverInput;
    output: GenerateImageFromPromptOutput;
  } | null;
  issues?: any;
}

export async function generateBookCover(
  prevState: CoverGenerationState,
  formData: FormData
): Promise<CoverGenerationState> {
  const validatedFields = GenerateCoverSchema.safeParse({
    title: formData.get('title'),
    author: formData.get('author'),
    stylePrompt: formData.get('stylePrompt'),
  });

  if (!validatedFields.success) {
    return {
      message: 'Invalid input for cover generation.',
      data: null,
      issues: validatedFields.error.flatten().fieldErrors,
    };
  }

  const { title, author, stylePrompt } = validatedFields.data;

  // Construct a detailed prompt for the image model.
  const prompt = `A professional book cover for a novel titled "${title}"` +
                 (author ? ` by ${author}. ` : '. ') +
                 `The cover art should be in the style of: ${stylePrompt}. ` +
                 `The title "${title}" should be clearly visible on the cover. Do not include any other text unless specified.`;

  try {
    const result = await generateImageFromPrompt({ prompt });
    if (!result || !result.imageDataUri) {
        return {
            message: 'The AI could not generate a cover. Please try a different prompt.',
            data: null,
        }
    }
    return {
      message: 'Cover generated successfully!',
      data: {
        input: validatedFields.data,
        output: result,
      },
    };
  } catch (error) {
    console.error('Book Cover Generation Error:', error);
    let errorMessage = 'An unexpected error occurred while generating the cover.';
    if (error instanceof Error) {
        errorMessage = error.message;
    }
    return {
      message: errorMessage,
      data: null,
    };
  }
}
