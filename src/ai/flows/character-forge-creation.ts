'use server';
/**
 * @fileOverview A Genkit flow for generating context-aware characters with detailed backstories and relationship graphs.
 *
 * - characterForgeCreation - A function that handles the character generation process.
 * - CharacterForgeCreationInput - The input type for the characterForgeCreation function.
 * - CharacterForgeCreationOutput - The return type for the characterForgeCreation function.
 */

import {ai} from '@/ai/genkit';
import {googleAI} from '@genkit-ai/google-genai';
import {z} from 'genkit';

const CharacterSchema = z.object({
  name: z.string().describe('The name of the generated character.'),
  description: z.string().describe('A brief overview of the character.'),
  backstory: z.string().describe('A detailed backstory for the character, relevant to the story context.'),
  personalityTraits: z.array(z.string()).describe('Key personality traits of the character.'),
  appearance: z.string().describe("A description of the character's physical appearance."),
  motivations: z.array(z.string()).describe("The primary motivations driving the character's actions."),
  fears: z.array(z.string()).describe('The primary fears that influence the character.'),
  strengths: z.array(z.string()).describe("The character's key strengths."),
  weaknesses: z.array(z.string()).describe("The character's key weaknesses or flaws."),
  quirk: z.string().describe('A unique habit, mannerism, or quirk the character possesses.'),
  relationships: z
    .array(
      z.object({
        targetCharacterName: z.string().describe('The name of the character this relationship is with.'),
        relationshipType: z.string().describe("The type of relationship (e.g., 'friend', 'rival', 'family member', 'mentor')."),
        dynamic: z.string().describe('A short description of the relationship dynamic or history.'),
      })
    )
    .describe('Relationships with other characters, including existing ones and other newly generated ones.'),
});

const CharacterForgeCreationInputSchema = z.object({
  storyContext: z.string().describe('The overall context, setting, and genre of the story.'),
  characterArchetype: z
    .string()
    .describe('The desired archetype or role for the character(s) (e.g., hero, villain, mentor, sidekick, wise elder).'),
  characterPrompt: z
    .string()
    .optional()
    .describe('Optional: provide a brief prompt, a few keywords, or partial details for a character. The AI will flesh out the rest. This can be used for randomization or to "finish" a character idea.'),
  numCharacters: z.number().int().min(1).max(5).default(1).describe('The number of characters to generate (1-5).'),
  existingCharacters: z
    .array(
      z.object({
        name: z.string(),
        description: z.string(),
        personality: z.string(),
      })
    )
    .optional()
    .describe('Details of existing characters in the story, to inform relationships and avoid redundancy.'),
});
export type CharacterForgeCreationInput = z.infer<typeof CharacterForgeCreationInputSchema>;

const CharacterForgeCreationOutputSchema = z.object({
  characters: z.array(CharacterSchema).describe('An array of generated characters, each with detailed backstories and relationship graphs.'),
});
export type CharacterForgeCreationOutput = z.infer<typeof CharacterForgeCreationOutputSchema>;

export async function characterForgeCreation(input: CharacterForgeCreationInput): Promise<CharacterForgeCreationOutput> {
  return characterForgeCreationFlow(input);
}

const characterForgePrompt = ai.definePrompt({
  name: 'characterForgeCreationPrompt',
  model: googleAI.model('gemini-1.5-flash'),
  input: {schema: CharacterForgeCreationInputSchema},
  output: {schema: CharacterForgeCreationOutputSchema},
  prompt: `You are an expert storyteller and character designer. Your task is to create deep, nuanced, and context-aware characters for a story.

**Story Context:**
{{{storyContext}}}

{{#if characterArchetype}}
**Desired Archetype(s):**
{{{characterArchetype}}}
{{/if}}

{{#if characterPrompt}}
**Character Prompt/Idea:**
{{{characterPrompt}}}
(Use this prompt as the primary inspiration. If it's a partial character, flesh it out completely.)
{{/if}}

{{#if existingCharacters.length}}
**Existing Characters in the Story (for relationship context):**
{{#each existingCharacters}}
- Name: {{{name}}}
  Description: {{{description}}}
  Personality: {{{personality}}}
{{/each}}
{{/if}}

Please generate {{numCharacters}} unique character(s) that fit the provided context.

For each character, provide the following details:
- **name**: The character's name.
- **description**: A brief overview of the character.
- **backstory**: A detailed backstory, relevant to the story context.
- **personalityTraits**: Key personality traits.
- **appearance**: A description of the character's physical appearance.
- **motivations**: What drives the character.
- **fears**: What the character is afraid of.
- **strengths**: What they are good at.
- **weaknesses**: Their significant flaws.
- **quirk**: A unique habit, mannerism, or quirk.
- **relationships**: Defined relationships with other generated characters and any provided existing characters.

Ensure the output is a JSON array of character objects, strictly following the provided schema.
`,
});

const characterForgeCreationFlow = ai.defineFlow(
  {
    name: 'characterForgeCreationFlow',
    inputSchema: CharacterForgeCreationInputSchema,
    outputSchema: CharacterForgeCreationOutputSchema,
  },
  async input => {
    const {output} = await characterForgePrompt(input);
    return output!;
  }
);
