
import { z } from 'zod';

export const TextToSpeechOutputSchema = z.object({
    media: z.string().describe('The base64 encoded audio data as a data URI.'),
});

export type TextToSpeechOutput = z.infer<typeof TextToSpeechOutputSchema>;
