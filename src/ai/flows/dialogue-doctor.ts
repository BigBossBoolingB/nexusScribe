'use server';
/**
 * @fileOverview An AI tool to analyze and improve dialogue in a script or manuscript.
 *
 * - dialogueDoctor - A function that handles the dialogue analysis.
 * - DialogueDoctorInput - The input type for the function.
 * - DialogueDoctorOutput - The return type for the function.
 */

import {ai} from '@/ai/genkit';
import {googleAI} from '@genkit-ai/google-genai';
import {z} from 'genkit';

const DialogueCharacterSchema = z.object({
  name: z.string().describe('The name of the character.'),
  personality: z.string().describe('A brief description of the character\'s personality, voice, and motivations.'),
});

const DialogueDoctorInputSchema = z.object({
  sceneContent: z.string().describe('The full dialogue scene to be analyzed. Should include character names before their lines (e.g., "JANE: ...").'),
  characters: z.array(DialogueCharacterSchema).describe('An array of characters involved in the scene, with their personality details.'),
});
export type DialogueDoctorInput = z.infer<typeof DialogueDoctorInputSchema>;

const LineSuggestionSchema = z.object({
    lineNumber: z.number().describe('The approximate line number of the original dialogue.'),
    originalLine: z.string().describe('The original line of dialogue.'),
    suggestedRewrite: z.string().describe('A rewritten version of the line to improve it.'),
    justification: z.string().describe('An explanation for why the rewrite is an improvement (e.g., "Adds subtext," "More in-character," "Improves pacing").'),
});

const DialogueDoctorOutputSchema = z.object({
  overallFeedback: z.string().describe("General feedback on the dialogue's strengths and weaknesses, including subtext, conflict, and character voice."),
  pacingAnalysis: z.string().describe("An analysis of the scene's rhythm and pacing, with suggestions for improvement."),
  lineSuggestions: z.array(LineSuggestionSchema).describe('Specific, line-by-line suggestions for improvement.'),
});
export type DialogueDoctorOutput = z.infer<typeof DialogueDoctorOutputSchema>;

export async function dialogueDoctor(
  input: DialogueDoctorInput
): Promise<DialogueDoctorOutput> {
  return dialogueDoctorFlow(input);
}

const prompt = ai.definePrompt({
  name: 'dialogueDoctorPrompt',
  model: googleAI.model('gemini-1.5-flash'),
  input: {schema: DialogueDoctorInputSchema},
  output: {schema: DialogueDoctorOutputSchema},
  prompt: `You are a master playwright and script doctor. Your task is to analyze a dialogue scene and provide actionable feedback to make it more compelling, character-driven, and effective.

**Characters in Scene:**
{{#each characters}}
- **{{name}}**: {{personality}}
{{/each}}

**Scene Content for Analysis:**
'''
{{{sceneContent}}}
'''

---

**Your Analysis:**
1.  **Overall Feedback:** Provide high-level feedback on the scene. Does it have clear goals? Is there subtext? Do the characters sound distinct? Is there rising tension?
2.  **Pacing Analysis:** Analyze the rhythm of the dialogue. Is it too fast? Too slow? Does the pacing serve the scene's emotional arc?
3.  **Line-by-Line Suggestions:** Identify specific lines that can be improved. For each, provide the original line, a suggested rewrite, and a justification for the change. Focus on making dialogue sharper, more revealing of character, and more impactful.

Produce a JSON object that follows the specified output schema.
`,
});

const dialogueDoctorFlow = ai.defineFlow(
  {
    name: 'dialogueDoctorFlow',
    inputSchema: DialogueDoctorInputSchema,
    outputSchema: DialogueDoctorOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
