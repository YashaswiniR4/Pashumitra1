
"use server";

import { 
    getLivestockRecommendations, 
    type LivestockRecommendationsInput, 
    type LivestockRecommendationsOutput 
} from "@/ai/flows/ai-recommendations-tool";

export async function getRecommendations(
  input: LivestockRecommendationsInput
): Promise<LivestockRecommendationsOutput> {
  try {
    const result = await getLivestockRecommendations(input);
    return result;
  } catch (error) {
    console.error("Error in getRecommendations action:", error);
    throw new Error("Failed to get recommendations from AI.");
  }
}
