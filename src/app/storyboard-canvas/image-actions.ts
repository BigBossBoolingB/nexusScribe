'use server';

import { generateImageFromPrompt } from '@/ai/flows/text-to-image-generation';
import { z } from 'zod';

const GenerateImageSchema = z.object({
  visualDescription: z.string().min(1, { message: 'A visual description is required.' }),
  cameraShot: z.string().min(1, { message: 'A camera shot is required.' }),
  style: z.string().optional().describe('An optional art style for the image.'),
});

export type ImageGenerationState = {
  message: string;
  imageDataUri?: string | null;
}

export async function generatePanelImage(
  prevState: ImageGenerationState,
  formData: FormData
): Promise<ImageGenerationState> {
  const validatedFields = GenerateImageSchema.safeParse({
    visualDescription: formData.get('visualDescription'),
    cameraShot: formData.get('cameraShot'),
    style: formData.get('style'),
  });

  if (!validatedFields.success) {
    return {
      message: 'Invalid input for image generation.',
    };
  }

  const { visualDescription, cameraShot, style } = validatedFields.data;

  // Combine descriptions to create a more detailed prompt for the image model.
  const prompt = `A single storyboard panel image for a story. Scene Description: ${visualDescription}. Camera: ${cameraShot}. Style: ${style || 'cinematic, detailed, atmospheric, digital art'}.`;

  try {
    const result = await generateImageFromPrompt({ prompt });
    if (!result || !result.imageDataUri) {
        return {
            message: 'The AI could not generate an image for this panel.',
        }
    }
    return {
      message: 'Image generated successfully!',
      imageDataUri: result.imageDataUri,
    };
  } catch (error) {
    console.error('Storyboard Panel Image Generation Error:', error);
    let errorMessage = 'An unexpected error occurred while generating the image.';
    if (error instanceof Error) {
        errorMessage = error.message;
    }
    return {
      message: errorMessage,
    };
  }
}
