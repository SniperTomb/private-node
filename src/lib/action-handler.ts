import { aiClient } from "@/lib/ai-service";
import { getSession } from "@/lib/session";
import { checkRateLimit } from "@/lib/rate-limit";
import { getRequestContext } from "@cloudflare/next-on-pages";
import { headers } from "next/headers";

export async function processGeneration(
  prompt: string,
  modelMode: "fast" | "slow",
  toolType: string
) {
  const session = await getSession();

  // 1. If user is Guest (not logged in)
  if (!session) {
    const headerList = await headers();
    const ip = headerList.get("x-forwarded-for") || "127.0.0.1";

    // Check Rate Limit (KV)
    // Note: getRequestContext() works when deployed. Locally we might need a fallback or mock.
    let env;
    try {
        env = getRequestContext().env;
    } catch (e) {
        // Local dev fallback if not running with wrangler binding
        console.warn("Could not get Cloudflare context, skipping rate limit check for dev.", e);
        env = {};
    }

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const { success } = await checkRateLimit({ env: env as any, ip });

    if (!success) {
      throw new Error("LIMIT_REACHED");
    }
  }

  // 2. If User is Logged In -> Check Credits
  if (session) {
    const cost = modelMode === "fast" ? 5 : 1;
    // In real app: Check DB for current credits.
    // For now we rely on session claim but ideally we query D1.
    if (session.credits < cost) {
       // throw new Error("INSUFFICIENT_CREDITS");
       // For this MVP, we just allow it but log it
       console.log("User would be out of credits here.");
    }
    // Deduct credits in D1 (Implementation skipped for MVP as we don't have live D1 binding in this env)
  }

  // 3. Select Model
  const model = modelMode === "fast"
    ? (process.env.AI_MODEL_FAST || "google/gemini-pro-1.5")
    : (process.env.AI_MODEL_SLOW || "google/gemini-flash-1.5");

  // 4. Generate
  // Note: Logo generator uses image endpoint, others use text.
  // We need to handle that distinction.
  if (toolType === "logo-generator") {
      const result = await aiClient.generateImage(prompt);
      return result || "Failed to generate image.";
  } else {
      return await aiClient.generateText(prompt, model);
  }
}
