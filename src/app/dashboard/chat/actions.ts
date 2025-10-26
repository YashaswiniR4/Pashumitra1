
"use server";

import { askPashuAI, type AIChatbotAssistantOutput } from "@/ai/flows/ai-chatbot-assistant";
import { textToSpeech } from "@/ai/flows/text-to-speech";
import { type TextToSpeechOutput } from "@/ai/flows/text-to-speech.types";

export type AskQuestionResult = AIChatbotAssistantOutput & {
    audioData: TextToSpeechOutput | null;
}

export async function askQuestion(
  question: string,
  generateAudio: boolean = false,
): Promise<AskQuestionResult> {
  try {
    const result = await askPashuAI({ question });
    let audioData: TextToSpeechOutput | null = null;
    if (generateAudio) {
        audioData = await textToSpeech(result.answer);
    }
    return { ...result, audioData };
  } catch (error) {
    console.error("Error in askQuestion action:", error);
    throw new Error("Failed to get answer from AI assistant.");
  }
}
