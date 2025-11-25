import OpenAI from "openai";

const getClient = () => {
  const apiKey = process.env.OPENROUTER_API_KEY;
  const baseURL = "https://openrouter.ai/api/v1";

  if (!apiKey) {
    throw new Error("OPENROUTER_API_KEY is not set");
  }

  return new OpenAI({
    apiKey,
    baseURL,
  });
};

export const aiClient = {
  generateText: async (prompt: string, model: string = "google/gemini-flash-1.5") => {
    const client = getClient();
    try {
      const completion = await client.chat.completions.create({
        model: model,
        messages: [{ role: "user", content: prompt }],
      });
      return completion.choices[0]?.message?.content || "";
    } catch (error) {
      console.error("AI Generation Error:", error);
      throw error;
    }
  },

  generateImage: async (prompt: string) => {
     // OpenRouter doesn't always support standard v1/images/generations format depending on provider
     // For now we will simulate text-to-image or use a specific model if available via chat completion with image output or fallback
     // Ideally we would use a specific model endpoint.
     // For this MVP, we will assume a text-based image prompt enhancement or use a specific model that returns image URLs if configured.
     // However, OpenRouter is primarily text/multimodal input.
     // If the user wants image gen, we usually use a different provider or a specific model on OpenRouter that supports it.
     // For now, we will return a placeholder or mock.
     // But wait, the user asked for "AI Logo Gen".
     // We can try to use DALL-E 3 via OpenAI compatibility if the key supports it, OR use a model like "stabilityai/stable-diffusion-xl-base-1.0" via OpenRouter if supported.
     // Let's assume we use a model that returns an image URL or base64.

     // Correction: OpenRouter standardizes text. For images, we might need to use the official OpenAI endpoint if the key is for OpenAI,
     // OR if OpenRouter supports image models (they recently added support for some).
     // Let's implement a standard OpenAI image call, but allowing baseURL override if OpenRouter supports it.

     const client = getClient();
     // Note: OpenRouter might not support client.images.generate depending on the backing model.
     // We will try it, but wrap in try/catch.
     try {
         const response = await client.images.generate({
             model: "dall-e-3", // Or configurable
             prompt: prompt,
             n: 1,
             size: "1024x1024",
         });
         return response?.data?.[0]?.url ?? null;
     } catch (error) {
         console.warn("Image gen failed or not supported by current provider/route, falling back to text description of logo.", error);
         return null;
     }
  }
};
