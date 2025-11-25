import type { KVNamespace } from "@cloudflare/workers-types";

export interface RateLimitContext {
  env: {
    SESSION_KV: KVNamespace;
  };
  ip: string;
}

export async function checkRateLimit(context: RateLimitContext): Promise<{ success: boolean; remaining: number }> {
  const { env, ip } = context;
  const limit = 3; // 3 requests per 24h for guests
  const key = `rate_limit:${ip}`;

  if (!env.SESSION_KV) {
    console.warn("KV binding SESSION_KV not found. Rate limiting disabled.");
    return { success: true, remaining: limit };
  }

  const current = await env.SESSION_KV.get(key);
  const count = current ? parseInt(current) : 0;

  if (count >= limit) {
    return { success: false, remaining: 0 };
  }

  // Increment
  // Note: KV doesn't have atomic increment, so there's a race condition risk, but acceptable for this use case.
  await env.SESSION_KV.put(key, (count + 1).toString(), { expirationTtl: 86400 }); // 24 hours

  return { success: true, remaining: limit - (count + 1) };
}
