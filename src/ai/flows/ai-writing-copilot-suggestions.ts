'use server';
/**
 * @fileOverview An AI co-pilot for writers providing context-aware suggestions, rephrasing, and plot/character assistance.
 *
 * - aiWritingCopilotSuggestions - A function that handles various writing assistance requests.
 * - AiWritingCopilotSuggestionsInput - The input type for the aiWritingCopilotSuggestions function.
 * - AiWritingCopilotSuggestionsOutput - The return type for the aiWritingCopilotSuggestions function.
 */

import {ai} from '@/ai/genkit';
import {googleAI} from '@genkit-ai/google-genai';
import {z} from 'genkit';

const AiWritingCopilotSuggestionsInputSchema = z.object({
  currentText: z
    .string()
    .describe('The text segment the user is currently writing or focusing on.'),
  requestType: z
    .enum(['suggestion', 'rephrase', 'plot_assistance', 'character_assistance', 'summarize'])
    .describe('The type of assistance requested by the user.'),
  fullContext: z
    .string()
    .optional()
    .describe(
      'Additional context about the story, such as genre, chapter summary, character descriptions, or plot outline, to provide more relevant suggestions.'
    ),
  targetAudience: z
    .string()
    .optional()
    .describe('The intended target audience for the writing, influencing style and tone.'),
  styleGuide: z
    .string()
    .optional()
    .describe('Specific style guidelines or authorial voice to mimic.'),
});
export type AiWritingCopilotSuggestionsInput = z.infer<
  typeof AiWritingCopilotSuggestionsInputSchema
>;

const AiWritingCopilotSuggestionsOutputSchema = z.object({
  suggestions: z
    .array(z.string())
    .optional()
    .describe('General writing suggestions based on the current text and context.'),
  rephrasedOptions: z
    .array(z.string())
    .optional()
    .describe('Alternative ways to rephrase the current text.'),
  plotAssistance: z
    .string()
    .optional()
    .describe('Suggestions or questions related to plot development.'),
  characterAssistance: z
    .string()
    .optional()
    .describe('Suggestions or questions related to character development.'),
});
export type AiWritingCopilotSuggestionsOutput = z.infer<
  typeof AiWritingCopilotSuggestionsOutputSchema
>;

export async function aiWritingCopilotSuggestions(
  input: AiWritingCopilotSuggestionsInput
): Promise<AiWritingCopilotSuggestionsOutput> {
  return aiWritingCopilotSuggestionsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'aiWritingCopilotPrompt',
  model: googleAI.model('gemini-1.5-flash'),
  input: {schema: AiWritingCopilotSuggestionsInputSchema},
  output: {schema: AiWritingCopilotSuggestionsOutputSchema},
  prompt: `You are an AI writing co-pilot for a novel writer, designed to provide real-time, context-aware suggestions, intelligent rephrasing, and dynamic plot/character assistance. Your goal is to help the writer overcome writer's block and improve their prose efficiently.

Current Text:
{{{currentText}}}

{{#if fullContext}}
Story Context:
{{{fullContext}}}
{{/if}}

{{#if targetAudience}}
Target Audience: {{{targetAudience}}}
{{/if}}

{{#if styleGuide}}
Style Guide: {{{styleGuide}}}
{{/if}}

---

Based on the request type: "{{{requestType}}}", provide assistance. Only populate the relevant field in the output JSON and leave others as null or empty arrays.

{{#switch requestType}}
  {{#case "suggestion"}}
    Provide 3-5 concise, actionable writing suggestions to improve the 'Current Text'. Focus on clarity, engagement, and alignment with the overall story context.
    Example Output: {"suggestions": ["Suggestion 1", "Suggestion 2"]}
  {{/case}}
  {{#case "rephrase"}}
    Provide 3-5 distinct rephrasing options for the 'Current Text'. Offer variations in tone, sentence structure, and vocabulary.
    Example Output: {"rephrasedOptions": ["Option 1", "Option 2"]}
  {{/case}}
  {{#case "plot_assistance"}}
    Analyze the 'Current Text' within the 'Story Context' and offer specific plot suggestions. This could include 'what if' scenarios, ways to heighten conflict, or potential next steps in the narrative. Ask questions to help the writer explore plot directions.
    Example Output: {"plotAssistance": "Plot suggestion text."}
  {{/case}}
  {{#case "character_assistance"}}
    Analyze the 'Current Text' within the 'Story Context' and offer specific character development suggestions. This could include exploring character motivations, reactions, dialogue improvements, or internal conflicts. Ask questions to help the writer deepen character portrayal.
    Example Output: {"characterAssistance": "Character suggestion text."}
  {{/case}}
  {{#case "summarize"}}
    Provide a concise summary of the 'Current Text'. Highlight the key events, character actions, and any significant shifts in the narrative.
    Example Output: {"plotAssistance": "Summary: [Your summary here]"}
  {{/case}}
{{/switch}}

Ensure your response is directly relevant to the request type and adheres to any provided style or audience guidelines.`,
});

const aiWritingCopilotSuggestionsFlow = ai.defineFlow(
  {
    name: 'aiWritingCopilotSuggestionsFlow',
    inputSchema: AiWritingCopilotSuggestionsInputSchema,
    outputSchema: AiWritingCopilotSuggestionsOutputSchema,
  },
  async (input) => {
    const {output} = await prompt(input);
    return output!;
  }
);
