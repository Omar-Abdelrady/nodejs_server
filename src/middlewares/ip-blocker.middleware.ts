import { NextFunction, Request, Response } from "express";
import { getClientIp } from "./ip.utils";

interface IpBlockerOptions {
  blockedIps: string[];
}

export const createIpBlockerMiddleware = (options: IpBlockerOptions) => {
  const blockedIps = new Set(options.blockedIps.map((ip) => ip.trim()).filter(Boolean));

  return (request: Request, response: Response, next: NextFunction): void => {
    if (blockedIps.size === 0) {
      next();
      return;
    }

    const requestIp = getClientIp(request);

    if (blockedIps.has(requestIp)) {
      response.status(403).json({ message: "Access denied for this IP address" });
      return;
    }

    next();
  };
};
