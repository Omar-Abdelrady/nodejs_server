import { Application } from "express";
import { container } from "tsyringe";
import { Environment } from "@/config/environment";
import { createIpBlockerMiddleware } from "./ip-blocker.middleware";
import { createRateLimiterMiddleware } from "./rate-limit.middleware";
import { errorHandlerMiddleware, notFoundMiddleware } from "./error-handler.middleware";

export const applySecurityMiddleware = (app: Application): void => {
  const environment = container.resolve(Environment);

  app.set("trust proxy", environment.get("TRUST_PROXY", "false") === "true");
  app.disable("x-powered-by");

  app.use(
    createIpBlockerMiddleware({
      blockedIps: environment.getList("BLOCKED_IPS"),
    })
  );

  app.use(
    createRateLimiterMiddleware({
      windowMs: environment.getNumber("RATE_LIMIT_WINDOW_MS", 60_000),
      maxRequests: environment.getNumber("RATE_LIMIT_MAX_REQUESTS", 100),
      blockDurationMs: environment.getNumber("RATE_LIMIT_BLOCK_DURATION_MS", 300_000),
      whitelistIps: environment.getList("RATE_LIMIT_WHITELIST_IPS"),
    })
  );
};

export const applyErrorMiddleware = (app: Application): void => {
  app.use(notFoundMiddleware);
  app.use(errorHandlerMiddleware);
};
