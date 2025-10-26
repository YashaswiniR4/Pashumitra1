
'use server';
/**
 * @fileOverview Detects livestock diseases from an image and provides a confidence score.
 *
 * - detectLivestockDisease - A function that handles the disease detection process.
 * - DetectLivestockDiseaseInput - The input type for the detectLivestockDisease function.
 * - DetectLivestockDiseaseOutput - The return type for the detectLivestockDisease function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const DetectLivestockDiseaseInputSchema = z.object({
  photoDataUri: z
    .string()
    .describe(
      'A photo of the livestock, as a data URI that must include a MIME type and use Base64 encoding. Expected format: \'data:<mimetype>;base64,<encoded_data>\'.' // prettier-ignore
    ),
});
export type DetectLivestockDiseaseInput = z.infer<typeof DetectLivestockDiseaseInputSchema>;

const DiseasePredictionSchema = z.object({
  disease: z.string().describe('The predicted disease.'),
  confidence: z.number().describe('The confidence score of the prediction (0-1).'),
});

const DetectLivestockDiseaseOutputSchema = z.object({
  predictions: z.array(DiseasePredictionSchema).describe('A list of possible disease predictions.'),
});
export type DetectLivestockDiseaseOutput = z.infer<typeof DetectLivestockDiseaseOutputSchema>;


export async function detectLivestockDisease(
  input: DetectLivestockDiseaseInput
): Promise<DetectLivestockDiseaseOutput> {
  return detectLivestockDiseaseFlow(input);
}

const prompt = ai.definePrompt({
  name: 'detectLivestockDiseasePrompt',
  input: {schema: DetectLivestockDiseaseInputSchema},
  output: {schema: DetectLivestockDiseaseOutputSchema},
  prompt: `You are an AI assistant that specializes in identifying livestock diseases from images.

  Analyze the provided image and predict up to 3 potential diseases affecting the livestock.
  For each prediction, provide a confidence score (0-1).

  Photo: {{media url=photoDataUri}}

  Ensure that the outputted JSON can be parsed.
  `,
});

const detectLivestockDiseaseFlow = ai.defineFlow(
  {
    name: 'detectLivestockDiseaseFlow',
    inputSchema: DetectLivestockDiseaseInputSchema,
    outputSchema: DetectLivestockDiseaseOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
