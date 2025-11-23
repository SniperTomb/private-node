"use server";

import { aiClient } from "@/lib/ai-service";

export async function generateBrandKit(input: string) {
  const prompt = `Suggest a complete Brand Kit for: "${input}".
  Include:
  1. Primary and Secondary Color Palette (with Hex codes).
  2. Font recommendations (Headings and Body).
  3. Brand Voice and Tone suggestions.
  4. Visual Style direction.`;
  return await aiClient.generateText(prompt);
}
