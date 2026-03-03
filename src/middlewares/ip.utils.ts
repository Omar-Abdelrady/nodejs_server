import { Request } from "express";

const normalizeIp = (value: string): string => {
  if (!value) {
    return "";
  }

  return value.replace(/^::ffff:/, "").trim();
};

export const getClientIp = (request: Request): string => {
  const forwardedFor = request.headers["x-forwarded-for"];

  if (typeof forwardedFor === "string" && forwardedFor.length > 0) {
    const firstForwardedIp = forwardedFor.split(",")[0];
    return normalizeIp(firstForwardedIp);
  }

  if (Array.isArray(forwardedFor) && forwardedFor.length > 0) {
    return normalizeIp(forwardedFor[0]);
  }

  return normalizeIp(request.ip || request.socket.remoteAddress || "");
};
