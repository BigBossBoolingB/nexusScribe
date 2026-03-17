'use server';

import { audioLabTts, type AudioLabTtsInput, type AudioLabTtsOutput } from '@/ai/flows/audio-lab-tts';
import { z } from 'zod';

const AudioLabTtsInputSchema = z.object({
  script: z.string().min(3, { message: 'Please provide a script with at least 3 characters.' }),
});

export type FormState = {
  message: string;
  data: AudioLabTtsOutput | null;
  issues?: string[];
};

export async function generateAudio(
  prevState: FormState,
  formData: FormData
): Promise<FormState> {
  const validatedFields = AudioLabTtsInputSchema.safeParse({
    script: formData.get('script'),
  });

  if (!validatedFields.success) {
    const issues = validatedFields.error.flatten().fieldErrors.script;
    return {
      message: issues?.[0] || 'There was an error with your submission.',
      data: null,
      issues: issues,
    };
  }

  try {
    const result = await audioLabTts(validatedFields.data as AudioLabTtsInput);
    if (!result || !result.audioDataUri) {
        return {
            message: 'The AI could not generate audio for this script. Please try again.',
            data: null
        }
    }
    return {
      message: 'Audio generated successfully!',
      data: result,
    };
  } catch (error) {
    console.error('Audio Lab Error:', error);
    let errorMessage = 'An unexpected error occurred while communicating with the AI. Please try again later.';
    if (error instanceof Error) {
        errorMessage = error.message;
    }
    return {
      message: errorMessage,
      data: null,
    };
  }
}
