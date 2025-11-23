"use server";

import { aiClient } from "@/lib/ai-service";

export async function generateSocialPost(input: string) {
  const prompt = `Write a compelling social media post (Instagram caption and Twitter/X thread) for: "${input}".
  Include relevant hashtags and emojis.`;
  return await aiClient.generateText(prompt);
}
