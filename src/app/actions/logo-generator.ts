"use server";

import { aiClient } from "@/lib/ai-service";

export async function generateLogo(input: string) {
  // Since we are simulating or using a specific endpoint, we handle the result here.
  // If aiClient.generateImage returns a URL, we return it.
  // If it returns null, we return a message.
  const imageUrl = await aiClient.generateImage(input);
  if (imageUrl) {
      return imageUrl;
  }
  return "Image generation is not currently available with the configured provider.";
}
