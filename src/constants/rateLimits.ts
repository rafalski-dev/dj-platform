import { appConfig } from "@/config/app";

// Public landing actions – max calls per IP in one time window
export const rateLimits = {
  checkDate: { limit: 15, windowSeconds: 60 },
  inquiry: { limit: 5, windowSeconds: 60 * 60 },
  newsletter: { limit: 5, windowSeconds: 60 * 60 },
  // every message costs money – in the demo nobody books a DJ, a visitor only tries it out
  chatbot: appConfig.isDemo
    ? { limit: 10, windowSeconds: 60 * 60 }
    : { limit: 20, windowSeconds: 10 * 60 },
} as const;

export type RateLimitAction = keyof typeof rateLimits;
