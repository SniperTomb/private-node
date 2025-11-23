"use server";

import { aiClient } from "@/lib/ai-service";

export async function generateBrandName(input: string) {
  const prompt = `Generate 10 creative and catchy brand names for a business described as: "${input}".
  Provide a brief explanation for each name. Format the output as a clean list.`;

  // In a real app, we would check DB credits here
  return await aiClient.generateText(prompt);
}
