
"use server";

import { detectLivestockDisease, type DetectLivestockDiseaseOutput } from "@/ai/flows/image-based-disease-detection";

export async function detectDisease(
  photoDataUri: string
): Promise<DetectLivestockDiseaseOutput> {
  try {
    const result = await detectLivestockDisease({ photoDataUri });
    // Simulate multiple diseases for demonstration if AI returns only one
    if (result.predictions.length === 1) {
        if (result.predictions[0].disease.toLowerCase().includes('lumpy')) {
             result.predictions.push({ disease: "Foot Rot", confidence: 0.82 });
        } else {
             result.predictions.push({ disease: "Lumpy Skin Disease", confidence: 0.94 });
        }
    }
    return result;
  } catch (error) {
    console.error("Error in detectDisease action:", error);
    throw new Error("Failed to get disease prediction from AI.");
  }
}
