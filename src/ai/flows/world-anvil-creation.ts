'use server';
/**
 * @fileOverview A Genkit flow for generating rich, detailed worlds for stories.
 *
 * - worldAnvilCreation - A function that handles the world generation process.
 * - WorldAnvilCreationInput - The input type for the worldAnvilCreation function.
 * - WorldAnvilCreationOutput - The return type for the worldAnvilCreation function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const WorldAnvilCreationInputSchema = z.object({
  storyContext: z.string().describe('A high-level summary of the story, genre, and themes.'),
  locationType: z.string().describe('The type of location to generate (e.g., city, kingdom, planet, dimension).'),
  keyElements: z.string().describe('Key elements to include, such as magic systems, technology levels, important factions, or historical events.'),
});
export type WorldAnvilCreationInput = z.infer<typeof WorldAnvilCreationInputSchema>;

const WorldAnvilCreationOutputSchema = z.object({
    name: z.string().describe("The name of the generated location."),
    description: z.string().describe("A detailed overview of the location, setting the scene for a story."),
    history: z.string().describe("A summary of the location's history, including major events and turning points."),
    culture: z.string().describe("An outline of the culture, including customs, beliefs, social structure, and arts."),
    geography: z.string().describe("Description of the physical landscape, climate, and notable geographical features."),
    keyLocations: z.array(z.object({
        name: z.string().describe("Name of a specific key location within the world."),
        description: z.string().describe("Description of this specific key location."),
    })).describe("A list of important sub-locations within the generated world (e.g., cities, landmarks, ruins)."),
});
export type WorldAnvilCreationOutput = z.infer<typeof WorldAnvilCreationOutputSchema>;

export async function worldAnvilCreation(input: WorldAnvilCreationInput): Promise<WorldAnvilCreationOutput> {
  return worldAnvilCreationFlow(input);
}

const prompt = ai.definePrompt({
  name: 'worldAnvilCreationPrompt',
  input: {schema: WorldAnvilCreationInputSchema},
  output: {schema: WorldAnvilCreationOutputSchema},
  prompt: `You are a master world-builder, a creator of universes for epic stories. Based on the user's request, construct a rich and detailed world.

**Story Context:**
{{{storyContext}}}

**Location Type to Generate:**
{{{locationType}}}

**Key Elements to Incorporate:**
{{{keyElements}}}

---

Generate a single, cohesive location based on the provided information. Flesh out its history, culture, geography, and notable internal locations. The world should feel alive and provide numerous hooks for storytelling. Provide your output in a structured JSON format.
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
