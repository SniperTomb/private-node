"use server";

import { processGeneration } from "@/lib/action-handler";

export async function generateLogo(input: string, mode: "fast" | "slow" = "slow") {
  return await processGeneration(input, mode, "logo-generator");
}
