'use server';
/**
 * @fileOverview This file implements a Genkit flow for the 'Plot Weaver' tool.
 * It generates structured narrative scenarios (e.g., 3-Act, Hero's Journey) based on a story idea.
 *
 * - plotWeaverStructuring - A function that generates a structured plot outline.
 * - PlotWeaverStructuringInput - The input type for the plotWeaverStructuring function.
 * - PlotWeaverStructuringOutput - The return type for the plotWeaverStructuring function.
 */

import { ai } from '@/ai/genkit';
import { googleAI } from '@genkit-ai/google-genai';
import { z } from 'genkit';

const PlotWeaverStructuringInputSchema = z.object({
  storyIdea: z
    .string()
    .describe(
      'A brief description of the story idea, including main characters, setting, and core conflict.'
    ),
  storyArc: z
    .enum([
      '3-Act Structure',
      "Hero's Journey",
      '6-Act Structure',
      '9-Act Structure',
    ])
    .describe('The desired narrative structure for the plot.'),
});
export type PlotWeaverStructuringInput = z.infer<
  typeof PlotWeaverStructuringInputSchema
>;

const PlotWeaverStructuringOutputSchema = z.object({
  title: z.string().describe('The title of the generated plot outline.'),
  summary: z.string().describe('A brief summary of the outlined plot.'),
  plotPoints: z
    .array(
      z.object({
        title: z.string().describe('The title of the plot point.'),
        description: z.string().describe('A detailed description of the plot point.'),
      })
    )
    .describe('A list of key plot points following the chosen narrative structure.'),
});
export type PlotWeaverStructuringOutput = z.infer<
  typeof PlotWeaverStructuringOutputSchema
>;

export async function plotWeaverStructuring(
  input: PlotWeaverStructuringInput
): Promise<PlotWeaverStructuringOutput> {
  return plotWeaverStructuringFlow(input);
}

const prompt = ai.definePrompt({
  name: 'plotWeaverStructuringPrompt',
  model: googleAI.model('gemini-1.5-flash'),
  input: { schema: PlotWeaverStructuringInputSchema },
  output: { schema: PlotWeaverStructuringOutputSchema },
  prompt: `You are an expert narrative architect. Your task is to generate a structured plot outline for a story based on the provided idea and desired story arc.

Story Idea: {{{storyIdea}}}
Desired Story Arc: {{{storyArc}}}

Please provide a structured output including a title, a summary of the plot, and a detailed list of key plot points that adhere to the "{{{storyArc}}}" structure. Each plot point should have a title and a description.`,
});

const plotWeaverStructuringFlow = ai.defineFlow(
  {
    name: 'plotWeaverStructuringFlow',
    inputSchema: PlotWeaverStructuringInputSchema,
    outputSchema: PlotWeaverStructuringOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);
