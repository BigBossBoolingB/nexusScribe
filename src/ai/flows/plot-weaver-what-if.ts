'use server';
/**
 * @fileOverview This file implements a Genkit flow for the 'Plot Weaver' what-if functionality.
 * It generates alternative scenarios for a specific plot point.
 *
 * - generateWhatIfScenarios - Generates alternative scenarios for a plot point.
 * - WhatIfScenariosInput - The input type for the function.
 * - WhatIfScenariosOutput - The return type for the function.
 */

import { ai } from '@/ai/genkit';
import { googleAI } from '@genkit-ai/google-genai';
import { z } from 'genkit';

const WhatIfScenariosInputSchema = z.object({
  storyContext: z.string().describe('The overall context of the story, including summary, characters, genre, etc.'),
  plotPointTitle: z.string().describe('The title of the plot point to generate alternatives for.'),
  plotPointDescription: z.string().describe('The original description of the plot point.'),
});
export type WhatIfScenariosInput = z.infer<typeof WhatIfScenariosInputSchema>;

const WhatIfScenariosOutputSchema = z.object({
  scenarios: z.array(z.string()).describe('An array of 3 alternative descriptions for the plot point.'),
});
export type WhatIfScenariosOutput = z.infer<typeof WhatIfScenariosOutputSchema>;

export async function generateWhatIfScenarios(
  input: WhatIfScenariosInput
): Promise<WhatIfScenariosOutput> {
  return whatIfScenariosFlow(input);
}

const prompt = ai.definePrompt({
  name: 'plotWeaverWhatIfPrompt',
  model: googleAI.model('gemini-1.5-flash'),
  input: { schema: WhatIfScenariosInputSchema },
  output: { schema: WhatIfScenariosOutputSchema },
  prompt: `You are an expert narrative strategist. Your task is to generate three creative "what if" scenarios for a specific plot point, considering the overall story context. These alternatives should offer interesting twists or different directions the story could take at this juncture.

Story Context:
{{{storyContext}}}

Original Plot Point:
Title: {{{plotPointTitle}}}
Description: {{{plotPointDescription}}}

---

Generate three distinct and compelling alternative descriptions for this plot point. Each scenario should be a paragraph.
`,
});

const whatIfScenariosFlow = ai.defineFlow(
  {
    name: 'whatIfScenariosFlow',
    inputSchema: WhatIfScenariosInputSchema,
    outputSchema: WhatIfScenariosOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);
