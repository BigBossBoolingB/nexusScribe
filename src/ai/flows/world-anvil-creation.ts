'use server';
/**
 * @fileOverview A Genkit flow for generating rich, detailed worlds for stories.
 *
 * - worldAnvilCreation - A function that handles the world generation process.
 * - WorldAnvilCreationInput - The input type for the worldAnvilCreation function.
 * - WorldAnvilCreationOutput - The return type for the worldAnvilCreation function.
 */

import {ai} from '@/ai/genkit';
import {googleAI} from '@genkit-ai/google-genai';
import {z} from 'genkit';

const WorldAnvilCreationInputSchema = z.object({
  storyContext: z.string().describe('A high-level summary of the story, genre, and themes.'),
  locationType: z.string().describe('The type of location to generate (e.g., city, kingdom, planet, dimension).'),
  keyElements: z.string().describe('Key elements to include, such as magic systems, technology levels, important factions, or historical events.'),
  parentWorldContext: z.string().optional().describe('If generating a subculture, provide the context of the main world here. The AI will generate a subculture that fits within this world.'),
});
export type WorldAnvilCreationInput = z.infer<typeof WorldAnvilCreationInputSchema>;

const WorldAnvilCreationOutputSchema = z.object({
    name: z.string().describe("The name of the generated location or subculture."),
    description: z.string().describe("A detailed overview of the location/subculture, setting the scene for a story."),
    history: z.string().describe("A summary of the location/subculture's history, including major events and turning points."),
    culture: z.string().describe("An outline of the culture, including customs, beliefs, social structure, and arts."),
    geography: z.string().describe("Description of the physical landscape, climate, and notable geographical features relevant to the location/subculture."),
    keyLocations: z.array(z.object({
        name: z.string().describe("Name of a specific key location within the world/subculture."),
        description: z.string().describe("Description of this specific key location."),
    })).describe("A list of important sub-locations within the generated world (e.g., cities, landmarks, ruins)."),
});
export type WorldAnvilCreationOutput = z.infer<typeof WorldAnvilCreationOutputSchema>;

export async function worldAnvilCreation(input: WorldAnvilCreationInput): Promise<WorldAnvilCreationOutput> {
  return worldAnvilCreationFlow(input);
}

const prompt = ai.definePrompt({
  name: 'worldAnvilCreationPrompt',
  model: googleAI.model('gemini-1.5-flash'),
  input: {schema: WorldAnvilCreationInputSchema},
  output: {schema: WorldAnvilCreationOutputSchema},
  prompt: `You are a master world-builder, a creator of universes for epic stories.

{{#if parentWorldContext}}
**Main World Context:**
{{{parentWorldContext}}}

Your task is to generate a distinct SUBCULTURE that exists within the main world described above. The subculture should be based on the provided location type and key elements, but its culture, history, and key locations should be relative to the parent world. For 'geography', describe the subculture's territory or typical environment within the larger world.
{{else}}
**Story Context:**
{{{storyContext}}}

**Location Type to Generate:**
{{{locationType}}}

**Key Elements to Incorporate:**
{{{keyElements}}}

Generate a single, cohesive location based on the provided information.
{{/if}}

---

Flesh out its history, culture, geography, and notable internal locations. The world should feel alive and provide numerous hooks for storytelling. Provide your output in a structured JSON format.
`,
});

const worldAnvilCreationFlow = ai.defineFlow(
  {
    name: 'worldAnvilCreationFlow',
    inputSchema: WorldAnvilCreationInputSchema,
    outputSchema: WorldAnvilCreationOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
