'use server';
/**
 * @fileOverview A Genkit flow for providing deep structural and stylistic analysis of a manuscript.
 *
 * - narrativeAnalysisFeedback - A function that handles the manuscript analysis process.
 * - NarrativeAnalysisFeedbackInput - The input type for the narrativeAnalysisFeedback function.
 * - NarrativeAnalysisFeedbackOutput - The return type for the narrativeAnalysisFeedback function.
 */

import {ai} from '@/ai/genkit';
import {googleAI} from '@genkit-ai/google-genai';
import {z} from 'genkit';

const NarrativeAnalysisFeedbackInputSchema = z.object({
  manuscriptContent: z
    .string()
    .describe('The full text content of the manuscript to be analyzed.'),
});
export type NarrativeAnalysisFeedbackInput = z.infer<
  typeof NarrativeAnalysisFeedbackInputSchema
>;

const NarrativeAnalysisFeedbackOutputSchema = z.object({
  plotRescueSuggestions: z
    .array(z.string())
    .describe('Suggestions to improve the plot, structure, or pacing of the manuscript.'),
  inconsistencies: z
    .array(z.string())
    .describe('Identified inconsistencies within the narrative, characters, or world-building.'),
  cliches: z
    .array(z.string())
    .describe('Flagged clichés in language, plot devices, or character tropes.'),
  structuralAnalysis: z
    .string()
    .describe(
      "A comprehensive analysis of the manuscript's overall structure, pacing, and flow."
    ),
  stylisticAnalysis: z
    .string()
    .describe(
      "An analysis of the author's writing style, tone, vocabulary, and sentence structure."
    ),
});
export type NarrativeAnalysisFeedbackOutput = z.infer<
  typeof NarrativeAnalysisFeedbackOutputSchema
>;

export async function narrativeAnalysisFeedback(
  input: NarrativeAnalysisFeedbackInput
): Promise<NarrativeAnalysisFeedbackOutput> {
  return narrativeAnalysisFeedbackFlow(input);
}

const narrativeAnalysisPrompt = ai.definePrompt({
  name: 'narrativeAnalysisPrompt',
  model: googleAI.model('gemini-1.5-flash'),
  input: {schema: NarrativeAnalysisFeedbackInputSchema},
  output: {schema: NarrativeAnalysisFeedbackOutputSchema},
  prompt: `You are an expert literary analyst specializing in manuscript critique. Your task is to perform a deep structural and stylistic analysis of the provided manuscript.

Focus on the following aspects:
1.  **Plot Rescue Suggestions**: Identify any weaknesses in the plot, pacing, or narrative arc and provide concrete suggestions for improvement.
2.  **Inconsistencies**: Pinpoint any logical, character, or world-building inconsistencies that detract from the story's coherence.
3.  **Clichés**: Flag any overused phrases, plot devices, character tropes, or thematic elements that could be more original.
4.  **Structural Analysis**: Provide an overall assessment of the manuscript's structure, including its beginning, middle, and end, pacing, and chapter organization.
5.  **Stylistic Analysis**: Evaluate the writing style, tone, vocabulary usage, sentence structure, and overall authorial voice.

Manuscript for Analysis:
{{{manuscriptContent}}}

Please provide your analysis in a structured JSON format.`,
});

const narrativeAnalysisFeedbackFlow = ai.defineFlow(
  {
    name: 'narrativeAnalysisFeedbackFlow',
    inputSchema: NarrativeAnalysisFeedbackInputSchema,
    outputSchema: NarrativeAnalysisFeedbackOutputSchema,
  },
  async (input) => {
    const {output} = await narrativeAnalysisPrompt(input);
    return output!;
  }
);
