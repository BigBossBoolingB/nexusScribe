'use server';
/**
 * @fileOverview A Genkit flow for generating a storyboard from a scene description.
 *
 * - storyboardCanvasGeneration - A function that handles the storyboard generation.
 * - StoryboardCanvasGenerationInput - The input type for the function.
 * - StoryboardCanvasGenerationOutput - The return type for the function.
 */

import {ai} from '@/ai/genkit';
import {googleAI} from '@genkit-ai/google-genai';
import {z} from 'genkit';

const StoryboardPanelSchema = z.object({
  panelNumber: z.number().int().describe('The sequential number of the panel in the storyboard.'),
  visualDescription: z.string().describe('A detailed description of the scene, characters, and action in this panel.'),
  cameraShot: z.string().describe('The camera shot type and angle (e.g., "Wide shot", "Close-up on character\'s face", "Over-the-shoulder shot").'),
  dialogue: z.string().optional().describe('Any dialogue spoken by characters in this panel.'),
});

const StoryboardCanvasGenerationInputSchema = z.object({
  sceneDescription: z.string().describe('The detailed description of the scene to be storyboarded, including characters, setting, actions, and mood.'),
});
export type StoryboardCanvasGenerationInput = z.infer<typeof StoryboardCanvasGenerationInputSchema>;

const StoryboardCanvasGenerationOutputSchema = z.object({
  panels: z.array(StoryboardPanelSchema).describe('An array of storyboard panels that visually represent the scene.'),
});
export type StoryboardCanvasGenerationOutput = z.infer<typeof StoryboardCanvasGenerationOutputSchema>;

export async function storyboardCanvasGeneration(input: StoryboardCanvasGenerationInput): Promise<StoryboardCanvasGenerationOutput> {
  return storyboardCanvasGenerationFlow(input);
}

const storyboardCanvasPrompt = ai.definePrompt({
  name: 'storyboardCanvasGenerationPrompt',
  model: googleAI.model('gemini-1.5-flash'),
  input: {schema: StoryboardCanvasGenerationInputSchema},
  output: {schema: StoryboardCanvasGenerationOutputSchema},
  prompt: `You are an expert film director and storyboard artist. Your task is to take a written scene description and break it down into a sequence of visual storyboard panels.

For each panel, you must provide a detailed visual description, specify the camera shot, and include any dialogue. Think about how to visually tell the story, focusing on character emotions, key actions, and establishing the setting.

**Scene Description:**
{{{sceneDescription}}}

---

Generate a sequence of storyboard panels that visually narrate the scene. Ensure the output is a JSON object containing an array of panel objects, strictly following the provided schema.
`,
});

const storyboardCanvasGenerationFlow = ai.defineFlow(
  {
    name: 'storyboardCanvasGenerationFlow',
    inputSchema: StoryboardCanvasGenerationInputSchema,
    outputSchema: StoryboardCanvasGenerationOutputSchema,
  },
  async input => {
    const {output} = await storyboardCanvasPrompt(input);
    return output!;
  }
);
