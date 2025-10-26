
"use server";

import { askPashuAI, type AIChatbotAssistantOutput } from "@/ai/flows/ai-chatbot-assistant";

export async function askQuestion(
  question: string
): Promise<AIChatbotAssistantOutput> {
  try {
    const result = await askPashuAI({ question });
    return result;
  } catch (error) {
    console.error("Error in askQuestion action:", error);
    throw new Error("Failed to get answer from AI assistant.");
  }
}
