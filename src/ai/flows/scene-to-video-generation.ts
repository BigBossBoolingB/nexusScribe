'use server';
/**
 * @fileOverview A Genkit flow for generating a video from a text prompt.
 *
 * - generateVideoFromScene - A function that handles video generation.
 * - GenerateVideoFromSceneInput - The input type for the function.
 * - GenerateVideoFromSceneOutput - The return type for the function.
 */

import { ai } from '@/ai/genkit';
import { googleAI } from '@genkit-ai/google-genai';
import { z } from 'genkit';
import { type MediaPart } from 'genkit';

const GenerateVideoFromSceneInputSchema = z.object({
  prompt: z.string().describe('The text prompt describing the scene to generate a video from.'),
  durationSeconds: z.number().int().min(2).max(8).default(5).describe('Length of the output video in seconds, between 2 and 8.'),
});
export type GenerateVideoFromSceneInput = z.infer<typeof GenerateVideoFromSceneInputSchema>;

const GenerateVideoFromSceneOutputSchema = z.object({
  videoDataUri: z
    .string()
    .describe("A data URI of the generated MP4 video file. Format: 'data:video/mp4;base64,<encoded_data>'."),
});
export type GenerateVideoFromSceneOutput = z.infer<typeof GenerateVideoFromSceneOutputSchema>;

export async function generateVideoFromScene(input: GenerateVideoFromSceneInput): Promise<GenerateVideoFromSceneOutput> {
  return generateVideoFromSceneFlow(input);
}

const generateVideoFromSceneFlow = ai.defineFlow(
  {
    name: 'generateVideoFromSceneFlow',
    inputSchema: GenerateVideoFromSceneInputSchema,
    outputSchema: GenerateVideoFromSceneOutputSchema,
  },
  async ({ prompt, durationSeconds }) => {
    let { operation } = await ai.generate({
      model: googleAI.model('veo-2.0-generate-001'),
      prompt: prompt,
      config: {
        durationSeconds: durationSeconds,
        aspectRatio: '16:9',
      },
    });

    if (!operation) {
      throw new Error('Expected the model to return an operation');
    }

    // Poll for completion
    while (!operation.done) {
      await new Promise((resolve) => setTimeout(resolve, 5000));
      operation = await ai.checkOperation(operation);
    }

    if (operation.error) {
      throw new Error('Failed to generate video: ' + operation.error.message);
    }

    const video = operation.output?.message?.content.find((p) => !!p.media);
    if (!video || !video.media?.url) {
      throw new Error('Failed to find the generated video in the operation result.');
    }
    
    // The URL from Veo is temporary and requires the API key to access.
    const videoDownloadResponse = await fetch(
        `${video.media.url}&key=${process.env.GEMINI_API_KEY}`
    );

    if (!videoDownloadResponse.ok || !videoDownloadResponse.body) {
        throw new Error(`Failed to download the generated video. Status: ${videoDownloadResponse.status}`);
    }

    const videoBuffer = await videoDownloadResponse.arrayBuffer();
    const base64 = Buffer.from(videoBuffer).toString('base64');
    
    return {
      videoDataUri: `data:video/mp4;base64,${base64}`,
    };
  }
);
