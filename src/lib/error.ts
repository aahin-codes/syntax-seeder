import { NextRequest } from "next/server";
import logger from "./logger";

// Success response builder
export function apiSuccess<T>(data: T, status = 200): Response {
  return Response.json({ success: true, data }, { status });
}

// Error response builder (replaces the inline Response.json calls in handleApiError)
export function apiError(message: string, status: number): Response {
  return Response.json({ success: false, error: message }, { status });
}

export class AppError extends Error {
  constructor(public statusCode: number, message: string) {
    super(message);
  }
}

export function handleApiError(err: unknown) {
  if (err instanceof AppError) {
    return apiError(err.message, err.statusCode);
  }
  logger.error({ err }, "Unhandled API error");
  return apiError("Internal server error", 500);
}

type RouteContext = { params: Promise<Record<string, string>> };
type RouteHandler = (req: NextRequest, ctx: RouteContext) => Promise<Response>;

export function withApiHandler(handler: RouteHandler): RouteHandler {
  return async (req, ctx) => {
    try {
      return await handler(req, ctx);
    } catch (err) {
      return handleApiError(err);
    }
  };
}
