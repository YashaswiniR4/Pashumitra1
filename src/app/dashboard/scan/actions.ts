
"use server";

import { detectLivestockDisease, type DetectLivestockDiseaseOutput } from "@/ai/flows/image-based-disease-detection";

export async function detectDisease(
  photoDataUri: string
): Promise<DetectLivestockDiseaseOutput> {
  try {
    const result = await detectLivestockDisease({ photoDataUri });
    return result;
  } catch (error) {
    console.error("Error in detectDisease action:", error);
    throw new Error("Failed to get disease prediction from AI.");
  }
}
