'use server';

import { plotWeaverStructuring, type PlotWeaverStructuringInput, type PlotWeaverStructuringOutput } from '@/ai/flows/plot-weaver-structuring';
import { z } from 'zod';

const PlotWeaverInputSchema = z.object({
  storyIdea: z.string().min(10, { message: 'Please provide a more detailed story idea (at least 10 characters).' }),
  storyArc: z.enum(["3-Act Structure", "Hero's Journey", "6-Act Structure", "9-Act Structure"]),
});

export type FormState = {
  message: string;
  data: {
    input: PlotWeaverStructuringInput;
    output: PlotWeaverStructuringOutput;
  } | null;
  issues?: Record<string, string[] | undefined> | undefined;
};

export async function generatePlot(
  prevState: FormState,
  formData: FormData
): Promise<FormState> {
  const validatedFields = PlotWeaverInputSchema.safeParse({
    storyIdea: formData.get('storyIdea'),
    storyArc: formData.get('storyArc'),
  });

  if (!validatedFields.success) {
    return {
      message: 'There was an error with your submission. Please check the fields below.',
      data: null,
      issues: validatedFields.error.flatten().fieldErrors,
    };
  }

  try {
    const result = await plotWeaverStructuring(validatedFields.data as PlotWeaverStructuringInput);
     if (!result || !result.plotPoints || result.plotPoints.length === 0) {
        return {
            message: 'The AI could not generate a plot based on your input. Please try again with a more descriptive idea.',
            data: null
        }
    }
    return {
      message: 'Plot generated successfully!',
      data: {
        input: validatedFields.data as PlotWeaverStructuringInput,
        output: result,
      },
    };
  } catch (error) {
    console.error('Plot Weaver Error:', error);
    return {
      message: 'An unexpected error occurred while communicating with the AI. Please try again later.',
      data: null,
    };
  }
}
