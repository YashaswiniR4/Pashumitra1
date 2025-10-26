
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

export type FeedbackData = {
  rating: "Correct" | "Partially Correct" | "Wrong";
  comment?: string;
};

export type SaveFeedbackInput = {
    scanId: string;
    userId: string;
    imageUrl: string;
    predictions: { disease: string; confidence: number }[];
    feedback: FeedbackData;
};

// This is a placeholder function. In a real application, this would
// interact with Firebase to save the data to Firestore.
export async function saveFeedback(input: SaveFeedbackInput): Promise<{success: boolean}> {
    console.log("Saving feedback to Firestore (simulated):", {
        ...input,
        createdAt: new Date().toISOString(),
        feedback: {
            ...input.feedback,
            timestamp: new Date().toISOString(),
        }
    });

    // Simulate a network delay
    await new Promise(resolve => setTimeout(resolve, 500));

    // In a real app, you would use the Firebase Admin SDK or a client-side call
    // with security rules to write to Firestore.
    // For example:
    // import { getFirestore } from 'firebase-admin/firestore';
    // const db = getFirestore();
    // await db.collection('scans').doc(input.scanId).set({
    //   userId: input.userId,
    //   imageUrl: input.imageUrl,
    //   predictions: input.predictions,
    //   feedback: { ...input.feedback, timestamp: FieldValue.serverTimestamp() },
    //   createdAt: FieldValue.serverTimestamp(),
    // });

    return { success: true };
}
