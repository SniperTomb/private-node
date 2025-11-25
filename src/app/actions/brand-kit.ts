"use server";

import { processGeneration } from "@/lib/action-handler";

export async function generateBrandKit(input: string, mode: "fast" | "slow" = "slow") {
  const prompt = `Suggest a complete Brand Kit for: "${input}".
  Include:
  1. Primary and Secondary Color Palette (with Hex codes).
  2. Font recommendations (Headings and Body).
  3. Brand Voice and Tone suggestions.
  4. Visual Style direction.`;
  return await processGeneration(prompt, mode, "brand-kit");
}
