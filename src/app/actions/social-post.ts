"use server";

import { processGeneration } from "@/lib/action-handler";

export async function generateSocialPost(input: string, mode: "fast" | "slow" = "slow") {
  const prompt = `Write a compelling social media post (Instagram caption and Twitter/X thread) for: "${input}".
  Include relevant hashtags and emojis.`;
  return await processGeneration(prompt, mode, "social-post");
}
