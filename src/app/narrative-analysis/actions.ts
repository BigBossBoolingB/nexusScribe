'use server';

import { narrativeAnalysisFeedback, type NarrativeAnalysisFeedbackInput, type NarrativeAnalysisFeedbackOutput } from '@/ai/flows/narrative-analysis-feedback';
import { z } from 'zod';

const NarrativeAnalysisInputSchema = z.object({
  manuscriptContent: z.string().min(100, { message: 'Please provide at least 100 characters for a meaningful analysis.' }),
});

export type FormState = {
  message: string;
  data: NarrativeAnalysisFeedbackOutput | null;
  issues?: string[];
};

export async function analyzeNarrative(
  prevState: FormState,
  formData: FormData
): Promise<FormState> {
  const validatedFields = NarrativeAnalysisInputSchema.safeParse({
    manuscriptContent: formData.get('manuscriptContent'),
  });

  if (!validatedFields.success) {
    const issues = validatedFields.error.flatten().fieldErrors.manuscriptContent;
    return {
      message: issues?.[0] || 'There was an error with your submission.',
      data: null,
      issues: issues,
    };
  }

  try {
    const result = await narrativeAnalysisFeedback(validatedFields.data as NarrativeAnalysisFeedbackInput);
    if (!result) {
        return {
            message: 'The AI could not analyze your manuscript. Please try again with different content.',
            data: null
        }
    }
    return {
      message: 'Analysis complete!',
      data: result,
    };
  } catch (error) {
    console.error('Narrative Analysis Error:', error);
    return {
      message: 'An unexpected error occurred while communicating with the AI. Please try again later.',
      data: null,
    };
  }
}
