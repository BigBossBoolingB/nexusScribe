'use server';
/**
 * @fileOverview This file implements the Genkit flow for the IngestionIndexingAndTagging story.
 * It provides functionality to ingest diverse content (PDFs, notes, voice memos),
 * extract text using AI-powered OCR or speech-to-text, and then intelligently
 * index and tag key elements like characters, plots, and themes.
 *
 * - ingestAndTag - The main function to trigger the content ingestion and analysis.
 * - IngestionIndexingAndTaggingInput - The input type for the ingestAndTag function.
 * - IngestionIndexingAndTaggingOutput - The return type for the ingestAndTag function.
 */

import { ai } from '@/ai/genkit';
import { googleAI } from '@genkit-ai/google-genai';
import { z } from 'genkit';

const IngestionIndexingAndTaggingInputSchema = z.object({
  mediaDataUri: z
    .string()
    .describe(
      "The content to be ingested, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'. This can be an image (for OCR), a PDF (for OCR), audio (for speech-to-text), or plain text."
    ),
  description: z
    .string()
    .optional()
    .describe('An optional description or context for the uploaded content.'),
});
export type IngestionIndexingAndTaggingInput = z.infer<
  typeof IngestionIndexingAndTaggingInputSchema
>;

const CharacterSchema = z.object({
  name: z.string().describe('The name of the character.'),
  description: z.string().describe('A brief description of the character.'),
});

const IngestionIndexingAndTaggingOutputSchema = z.object({
  extractedText: z
    .string()
    .describe('The full text extracted from the input content via OCR or speech-to-text.'),
  characters: z
    .array(CharacterSchema)
    .describe('A list of identified characters with their descriptions.'),
  plots: z
    .array(z.string())
    .describe('A list of identified plot points or summaries from the content.'),
  themes: z.array(z.string()).describe('A list of identified themes within the content.'),
  tags: z.array(z.string()).describe('A list of general keywords or tags for the content.'),
});
export type IngestionIndexingAndTaggingOutput = z.infer<
  typeof IngestionIndexingAndTaggingOutputSchema
>;

export async function ingestAndTag(
  input: IngestionIndexingAndTaggingInput
): Promise<IngestionIndexingAndTaggingOutput> {
  return ingestionIndexingAndTaggingFlow(input);
}

// Define the prompt for analyzing the extracted text
const ANALYZE_TEXT_PROMPT = ai.definePrompt({
  name: 'analyzeExtractedTextPrompt',
  model: googleAI.model('gemini-1.5-flash'),
  input: {
    schema: z.object({
      extractedContentText: z.string().describe('The text extracted from the input media.'),
      description: z.string().optional().describe('An optional description or context for the content.'),
    }),
  },
  output: { schema: IngestionIndexingAndTaggingOutputSchema },
  prompt: `You are an expert literary analyst. Your task is to analyze the provided content.
Identify and extract key elements such as characters (with brief descriptions), plot points, themes, and relevant general tags.
The 'extractedText' field in your output should contain the full text provided for analysis.

Output your analysis as a JSON object matching the following schema:
{{{_outputSchema}}}

${'```json'}
{
  "extractedText": "{{extractedContentText}}",
  "characters": [],
  "plots": [],
  "themes": [],
  "tags": []
}
${'```'}

${'```'}
{{extractedContentText}}
${'```'}

{{#if description}}
Additional context/description: {{description}}
{{/if}}
`,
});

const ingestionIndexingAndTaggingFlow = ai.defineFlow(
  {
    name: 'ingestionIndexingAndTaggingFlow',
    inputSchema: IngestionIndexingAndTaggingInputSchema,
    outputSchema: IngestionIndexingAndTaggingOutputSchema,
  },
  async (input) => {
    let extractedText = '';
    const parts = input.mediaDataUri.split(';');
    const mimeType = parts[0].split(':')[1];

    if (!mimeType) {
      throw new Error('Invalid mediaDataUri: MIME type not found.');
    }

    if (mimeType.startsWith('text/')) {
      // For plain text, decode directly from base64
      const base64Content = parts[1].split(',')[1];
      extractedText = Buffer.from(base64Content, 'base64').toString('utf8');
    } else if (mimeType.startsWith('image/') || mimeType === 'application/pdf') {
      // For images and PDFs, use a multimodal model for OCR
      const { text } = await ai.generate({
        model: 'googleai/gemini-1.5-flash', // Gemini 1.5 Flash supports multimodal inputs
        prompt: [
          { media: { url: input.mediaDataUri, contentType: mimeType } },
          { text: 'Extract all discernible text from this content.' },
        ],
      });
      extractedText = text || '';
    } else if (mimeType.startsWith('audio/')) {
      // For audio, use a multimodal model for speech-to-text
      const { text } = await ai.generate({
        model: 'googleai/gemini-1.5-flash', // Gemini 1.5 Flash supports multimodal inputs for STT
        prompt: [
          { media: { url: input.mediaDataUri, contentType: mimeType } },
          { text: 'Transcribe the audio into text.' },
        ],
      });
      extractedText = text || '';
    } else {
      throw new Error(`Unsupported media type: ${mimeType}`);
    }

    // Now, analyze the extracted text using the dedicated prompt
    const { output } = await ANALYZE_TEXT_PROMPT({
      extractedContentText: extractedText,
      description: input.description,
    });

    if (!output) {
      throw new Error('Failed to analyze extracted text.');
    }

    return output;
  }
);
