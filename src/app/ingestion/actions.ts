'use server';

import { ingestAndTag, type IngestionIndexingAndTaggingOutput } from '@/ai/flows/ingestion-indexing-and-tagging';
import { z } from 'zod';

const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10MB
const ACCEPTED_MIME_TYPES = [
  'image/jpeg',
  'image/png',
  'image/webp',
  'application/pdf',
  'audio/mpeg',
  'audio/wav',
  'audio/mp3',
  'text/plain',
];

const IngestionSchema = z.object({
  mediaFile: z
    .instanceof(File)
    .refine((file) => file.size > 0, 'File is empty.')
    .refine((file) => file.size <= MAX_FILE_SIZE, `Max file size is 10MB.`)
    .refine(
      (file) => ACCEPTED_MIME_TYPES.includes(file.type),
      'Unsupported file type.'
    ),
  description: z.string().optional(),
});

export type FormState = {
  message: string;
  data: IngestionIndexingAndTaggingOutput | null;
  issues?: string[];
};

// Helper to convert file to data URI
async function fileToDataUri(file: File): Promise<string> {
    const arrayBuffer = await file.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);
    return `data:${file.type};base64,${buffer.toString('base64')}`;
}

export async function ingestAndTagContent(
  prevState: FormState,
  formData: FormData
): Promise<FormState> {
  const mediaFile = formData.get('mediaDataUri') as File | null;
  
  if (!mediaFile) {
    return {
        message: 'No file was uploaded. Please select a file to ingest.',
        data: null
    }
  }

  const validatedFields = IngestionSchema.safeParse({
    mediaFile,
    description: formData.get('description'),
  });

  if (!validatedFields.success) {
    const issues = validatedFields.error.flatten().fieldErrors.mediaFile;
    return {
      message: issues?.[0] || 'Invalid file.',
      data: null,
      issues: issues,
    };
  }

  try {
    const mediaDataUri = await fileToDataUri(validatedFields.data.mediaFile);

    const result = await ingestAndTag({
      mediaDataUri,
      description: validatedFields.data.description,
    });
    
    if (!result || !result.extractedText) {
        return {
            message: "The AI could not extract any text from the provided file. It might be corrupted, empty, or in an unsupported format.",
            data: null
        }
    }

    return {
      message: 'Content ingested and analyzed successfully!',
      data: result,
    };
  } catch (error) {
    console.error('Ingestion Error:', error);
    let errorMessage = 'An unexpected error occurred while processing your file. Please try again later.';
    if (error instanceof Error) {
        if(error.message.includes('Unsupported media type')) {
            errorMessage = "The AI doesn't support this file type, even if it was accepted. Please try a different format.";
        } else {
            errorMessage = error.message;
        }
    }
    return {
      message: errorMessage,
      data: null,
    };
  }
}
