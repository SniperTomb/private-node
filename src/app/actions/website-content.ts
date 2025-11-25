"use server";

import { processGeneration } from "@/lib/action-handler";

export async function generateWebsiteContent(input: string, mode: "fast" | "slow" = "slow") {
  const prompt = `Write the Hero Section content (Headline, Subheadline, CTA button text) and a brief "About Us" section for a website based on this description: "${input}".`;
  return await processGeneration(prompt, mode, "website-content");
}
