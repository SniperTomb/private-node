"use server";

import { processGeneration } from "@/lib/action-handler";

export async function generateSlogan(input: string, mode: "fast" | "slow" = "slow") {
  const prompt = `Generate 10 catchy slogans or taglines for a brand described as: "${input}".
  The slogans should be memorable, short, and impactful.`;
  return await processGeneration(prompt, mode, "slogan");
}
