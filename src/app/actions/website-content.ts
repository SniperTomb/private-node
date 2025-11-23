"use server";

import { aiClient } from "@/lib/ai-service";

export async function generateWebsiteContent(input: string) {
  const prompt = `Write the Hero Section content (Headline, Subheadline, CTA button text) and a brief "About Us" section for a website based on this description: "${input}".`;
  return await aiClient.generateText(prompt);
}
