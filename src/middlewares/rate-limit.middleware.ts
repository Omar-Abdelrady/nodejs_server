import { NextFunction, Request, Response } from "express";
import { getClientIp } from "./ip.utils";

interface RateLimitOptions {
  windowMs: number;
  maxRequests: number;
  blockDurationMs: number;
  whitelistIps: string[];
}

interface RateLimitEntry {
  count: number;
  windowStart: number;
  blockedUntil: number | null;
}

export const createRateLimiterMiddleware = (options: RateLimitOptions) => {
  const store = new Map<string, RateLimitEntry>();
  const whitelist = new Set(options.whitelistIps.map((ip) => ip.trim()).filter(Boolean));

  const cleanupInterval: ReturnType<typeof setInterval> = setInterval(() => {
    const now = Date.now();

    for (const [ip, entry] of store.entries()) {
      const expiredWindow = now - entry.windowStart > options.windowMs;
      const noLongerBlocked = !entry.blockedUntil || entry.blockedUntil <= now;

      if (expiredWindow && noLongerBlocked) {
        store.delete(ip);
      }
    }
  }, Math.max(options.windowMs, 30_000));

  if (typeof cleanupInterval !== "number") {
    cleanupInterval.unref();
  }

  return (request: Request, response: Response, next: NextFunction): void => {
    const requestIp = getClientIp(request);

    if (whitelist.has(requestIp)) {
      next();
      return;
    }

    const now = Date.now();
    const currentEntry = store.get(requestIp);

    const entry: RateLimitEntry =
      currentEntry && now - currentEntry.windowStart <= options.windowMs
        ? currentEntry
        : { count: 0, windowStart: now, blockedUntil: null };

    if (entry.blockedUntil && entry.blockedUntil > now) {
      const retryAfterSeconds = Math.ceil((entry.blockedUntil - now) / 1000);
      response.setHeader("Retry-After", retryAfterSeconds.toString());
      response.status(429).json({ message: "Too many requests. Try again later." });
      return;
    }

    if (entry.blockedUntil && entry.blockedUntil <= now) {
      entry.blockedUntil = null;
      entry.count = 0;
      entry.windowStart = now;
    }

    entry.count += 1;

    const remaining = Math.max(options.maxRequests - entry.count, 0);
    const resetAt = entry.windowStart + options.windowMs;

    response.setHeader("X-RateLimit-Limit", options.maxRequests.toString());
    response.setHeader("X-RateLimit-Remaining", remaining.toString());
    response.setHeader("X-RateLimit-Reset", Math.ceil(resetAt / 1000).toString());

    if (entry.count > options.maxRequests) {
      entry.blockedUntil = now + options.blockDurationMs;
      store.set(requestIp, entry);

      const retryAfterSeconds = Math.ceil(options.blockDurationMs / 1000);
      response.setHeader("Retry-After", retryAfterSeconds.toString());
      response.status(429).json({ message: "Rate limit exceeded. IP temporarily blocked." });
      return;
    }

    store.set(requestIp, entry);
    next();
  };
};
