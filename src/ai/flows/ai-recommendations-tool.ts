'use server';
/**
 * @fileOverview AI-driven recommendations for livestock management.
 *
 * - getLivestockRecommendations - A function that provides AI recommendations for livestock management.
 * - LivestockRecommendationsInput - The input type for the getLivestockRecommendations function.
 * - LivestockRecommendationsOutput - The return type for the getLivestockRecommendations function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const LivestockRecommendationsInputSchema = z.object({
  animalType: z.string().describe('The type of livestock (e.g., cow, goat, sheep).'),
  environment: z.string().describe('Description of the animal\u2019s environment and living conditions.'),
  currentHealthPractices: z.string().describe('Current health practices and feeding habits.'),
});
export type LivestockRecommendationsInput = z.infer<typeof LivestockRecommendationsInputSchema>;

const LivestockRecommendationsOutputSchema = z.object({
  recommendations: z.string().describe('AI-driven recommendations for preventative care and best practices in livestock management.'),
});
export type LivestockRecommendationsOutput = z.infer<typeof LivestockRecommendationsOutputSchema>;

export async function getLivestockRecommendations(input: LivestockRecommendationsInput): Promise<LivestockRecommendationsOutput> {
  return livestockRecommendationsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'livestockRecommendationsPrompt',
  input: {schema: LivestockRecommendationsInputSchema},
  output: {schema: LivestockRecommendationsOutputSchema},
  prompt: `You are an expert in livestock management and preventative care. Based on the details provided, offer actionable recommendations to improve the health and productivity of the animals.

Animal Type: {{{animalType}}}
Environment: {{{environment}}}
Current Health Practices: {{{currentHealthPractices}}}

Provide specific, practical, and easy-to-implement recommendations for the farmer.`,
});

const livestockRecommendationsFlow = ai.defineFlow(
  {
    name: 'livestockRecommendationsFlow',
    inputSchema: LivestockRecommendationsInputSchema,
    outputSchema: LivestockRecommendationsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
