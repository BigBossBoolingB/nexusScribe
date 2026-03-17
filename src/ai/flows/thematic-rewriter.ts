'use server';
/**
 * @fileOverview An AI tool to analyze and rewrite narratives to better align with a chosen theme.
 *
 * - thematicRewriter - A function that handles the thematic rewriting process.
 * - ThematicRewriterInput - The input type for the function.
 * - ThematicRewriterOutput - The return type for the function.
 */

import {ai} from '@/ai/genkit';
import {googleAI} from '@genkit-ai/google-genai';
import {z} from 'genkit';

const ThematicRewriterInputSchema = z.object({
  storyContent: z.string().describe('The full text of the story, plot outline, or manuscript chapter to be analyzed and rewritten.'),
  desiredTheme: z.string().describe('The core theme the user wants to emphasize in the narrative (e.g., "Redemption," "Betrayal," "The cost of ambition").'),
  analysisFocus: z.enum([
      'Cause and Effect',
      'Vocabulary and Tone',
      'Plot Structure',
      'World-Building Consistency'
    ]).describe('The specific area of analysis and rewriting to focus on.'),
  authorStyle: z.string().optional().describe('The writing style of a famous author to mimic (e.g., "Ernest Hemingway", "Jane Austen", "William Gibson").'),
});
export type ThematicRewriterInput = z.infer<typeof ThematicRewriterInputSchema>;

const RewrittenPlotPointSchema = z.object({
    originalEvent: z.string().describe('A summary of the original event or plot point.'),
    revisedEvent: z.string().describe('The rewritten event, modified to better reflect the desired theme.'),
    justification: z.string().describe('An explanation of why the event was changed and how it enhances the theme and improves cause and effect.'),
});

const ThematicRewriterOutputSchema = z.object({
  thematicSummary: z.string().describe("A brief summary of how the narrative can be improved to better reflect the desired theme."),
  rewrittenPlot: z.array(RewrittenPlotPointSchema).describe('A sequence of rewritten plot points, showing the before and after with justifications.'),
  writingSuggestions: z.array(z.string()).describe('Three actionable writing suggestions as buttons to improve the text in line with the theme and analysis focus.'),
});
export type ThematicRewriterOutput = z.infer<typeof ThematicRewriterOutputSchema>;

export async function thematicRewriter(
  input: ThematicRewriterInput
): Promise<ThematicRewriterOutput> {
  return thematicRewriterFlow(input);
}

const prompt = ai.definePrompt({
  name: 'thematicRewriterPrompt',
  model: googleAI.model('gemini-1.5-flash'),
  input: {schema: ThematicRewriterInputSchema},
  output: {schema: ThematicRewriterOutputSchema},
  prompt: `You are a master editor and narrative strategist. Your task is to analyze a piece of writing and rewrite its plot to more strongly and effectively convey a specific theme by improving cause and effect.

**Story Content:**
'''
{{{storyContent}}}
'''

**Desired Theme:** {{{desiredTheme}}}
**Analysis Focus:** {{{analysisFocus}}}
{{#if authorStyle}}
**Author Style to Mimic:** {{{authorStyle}}}
{{/if}}

**Your Task:**
1.  **Analyze and Summarize:** Briefly summarize how the provided story content can be thematically strengthened.
2.  **Rewrite Plot Points:** Identify key events in the story. Rewrite and reorder them to create a stronger cause-and-effect chain that revolves around the 'Desired Theme'. For each rewritten point, provide the original event, the revised event, and a clear justification for the change. Focus on the 'Analysis Focus'.
{{#if authorStyle}}
    When rewriting, adopt the vocabulary, sentence structure, and tone of {{{authorStyle}}}.
{{/if}}
3.  **Provide Writing Suggestions:** Offer three concise, button-style suggestions that the writer can use to further enhance their work based on the theme and analysis.

Produce a JSON object that follows the specified output schema.
`,
});

const thematicRewriterFlow = ai.defineFlow(
  {
    name: 'thematicRewriterFlow',
    inputSchema: ThematicRewriterInputSchema,
    outputSchema: ThematicRewriterOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
