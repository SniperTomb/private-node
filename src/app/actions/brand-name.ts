"use server";

import { processGeneration } from "@/lib/action-handler";

export async function generateBrandName(input: string, mode: "fast" | "slow" = "slow") {
  const prompt = `Generate 10 creative and catchy brand names for a business described as: "${input}".
  Provide a brief explanation for each name. Format the output as a clean list.`;

  return await processGeneration(prompt, mode, "brand-name");
}
