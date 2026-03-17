'use server';

import { dialogueDoctor, type DialogueDoctorInput, type DialogueDoctorOutput } from '@/ai/flows/dialogue-doctor';
import { z } from 'zod';

const DialogueDoctorClientInputSchema = z.object({
  sceneContent: z.string().min(20, { message: 'Please provide a scene with at least 20 characters.' }),
  characters: z.string().min(3, { message: 'Please define at least one character.' }),
});

export type FormState = {
  message: string;
  data: {
    input: DialogueDoctorInput;
    output: DialogueDoctorOutput;
  } | null;
  issues?: any;
};

export async function analyzeDialogue(
  prevState: FormState,
  formData: FormData
): Promise<FormState> {
  const validatedFields = DialogueDoctorClientInputSchema.safeParse({
    sceneContent: formData.get('sceneContent'),
    characters: formData.get('characters'),
  });

  if (!validatedFields.success) {
    return {
      message: 'There was an error with your submission. Please check the fields below.',
      data: null,
      issues: validatedFields.error.flatten().fieldErrors,
    };
  }
  
  let charactersParsed;
  try {
    // A bit of a hack: wrap the user's character definitions in a JSON array and parse.
    // This expects the user to write `name: "...", personality: "..."` objects separated by commas.
    charactersParsed = JSON.parse(`[${validatedFields.data.characters}]`);
  } catch (e) {
      return {
          message: "Invalid format for Characters. Please provide one or more valid JSON objects, separated by commas. E.g. { \"name\": \"Jane\", \"personality\": \"Witty\" }",
          data: null,
      }
  }
  
  const finalInput: DialogueDoctorInput = {
      sceneContent: validatedFields.data.sceneContent,
      characters: charactersParsed,
  }

  try {
    const result = await dialogueDoctor(finalInput);
    if (!result || !result.overallFeedback) {
        return {
            message: 'The AI could not analyze your dialogue. Please try again with a different input.',
            data: null
        }
    }
    return {
      message: 'Dialogue analysis complete!',
      data: {
        input: finalInput,
        output: result
      },
    };
  } catch (error) {
    console.error('Dialogue Doctor Error:', error);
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
