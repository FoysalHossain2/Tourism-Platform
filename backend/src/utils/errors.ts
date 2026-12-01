export class AppError extends Error {
  constructor(
    public readonly status: number,
    public readonly code: string,
    message: string,
    public readonly details?: unknown,
  ) {
    super(message);
    this.name = "AppError";
  }
}

export const Errors = {
  badRequest: (message = "Bad request", details?: unknown, code = "BAD_REQUEST") => new AppError(400, code, message, details),
  unauthorized: (message = "Authentication required") => new AppError(401, "UNAUTHORIZED", message),
  forbidden: (message = "You do not have permission to perform this action", code = "FORBIDDEN") => new AppError(403, code, message),
  notFound: (message = "Resource not found") => new AppError(404, "NOT_FOUND", message),
  conflict: (message = "Conflict", code = "CONFLICT") => new AppError(409, code, message),
  unprocessable: (message: string, code = "UNPROCESSABLE") => new AppError(422, code, message),
  tooMany: (message = "Too many requests, please try again later") => new AppError(429, "RATE_LIMITED", message),
  badGateway: (message = "Upstream service failed") => new AppError(502, "UPSTREAM_ERROR", message),
};
