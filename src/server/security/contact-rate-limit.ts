import { headers } from "next/headers";
import { Ratelimit } from "@upstash/ratelimit";
import { Redis } from "@upstash/redis";

let ratelimit: Ratelimit | null = null;

function getRatelimit() {
  if (ratelimit) return ratelimit;

  const url = process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN;

  if (url && token) {
    ratelimit = new Ratelimit({
      redis: new Redis({ url, token }),
      limiter: Ratelimit.slidingWindow(3, "60 m"),
      analytics: true,
    });
  }

  return ratelimit;
}

export async function checkContactRateLimit(): Promise<{ allowed: boolean; error?: string }> {
  const limiter = getRatelimit();
  if (!limiter) return { allowed: true };

  const headersList = await headers();
  const forwarded = headersList.get("x-forwarded-for");
  const ip = forwarded?.split(",")[0]?.trim() || "anonymous";

  const { success } = await limiter.limit(`contact:${ip}`);

  if (!success) {
    return {
      allowed: false,
      error: "Limite de envios atingido. Tente novamente em até 60 minutos.",
    };
  }

  return { allowed: true };
}
