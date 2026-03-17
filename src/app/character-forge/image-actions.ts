'use server';

import { generateImageFromPrompt } from '@/ai/flows/text-to-image-generation';
import { z } from 'zod';

const GenerateImageSchema = z.object({
  description: z.string().min(1, { message: 'A character description is required.' }),
  appearance: z.string().min(1, { message: 'An appearance description is required.' }),
  style: z.string().optional().describe('An optional art style for the image.'),
});

export type ImageGenerationState = {
  message: string;
  imageDataUri?: string | null;
}

export async function generateCharacterImage(
  prevState: ImageGenerationState,
  formData: FormData
): Promise<ImageGenerationState> {
  const validatedFields = GenerateImageSchema.safeParse({
    description: formData.get('description'),
    appearance: formData.get('appearance'),
    style: formData.get('style'),
  });

  if (!validatedFields.success) {
    return {
      message: 'Invalid input for image generation.',
    };
  }

  const { description, appearance, style } = validatedFields.data;

  // Combine descriptions to create a more detailed prompt for the image model.
  const prompt = `A fantasy character portrait of a character. Description: ${description}. Physical Appearance: ${appearance}. Style: ${style || 'digital painting, detailed, cinematic lighting, fantasy art'}.`;

  try {
    const result = await generateImageFromPrompt({ prompt });
    if (!result || !result.imageDataUri) {
        return {
            message: 'The AI could not generate an image for this character.',
        }
    }
    return {
      message: 'Image generated successfully!',
      imageDataUri: result.imageDataUri,
    };
  } catch (error) {
    console.error('Character Image Generation Error:', error);
    let errorMessage = 'An unexpected error occurred while generating the image.';
    if (error instanceof Error) {
        errorMessage = error.message;
    }
    return {
      message: errorMessage,
    };
  }
}
