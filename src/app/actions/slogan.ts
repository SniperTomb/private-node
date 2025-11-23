"use server";

import { aiClient } from "@/lib/ai-service";

export async function generateSlogan(input: string) {
  const prompt = `Generate 10 catchy slogans or taglines for a brand described as: "${input}".
  The slogans should be memorable, short, and impactful.`;
  return await aiClient.generateText(prompt);
}
