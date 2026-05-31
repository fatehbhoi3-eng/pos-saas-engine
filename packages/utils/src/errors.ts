/**
 * Path: packages/utils/src/errors.ts
 * Purpose: Standardized application error classes for precise error handling and API responses.
 * Last Modified: 2026-05-30
 */

/**
 * Base custom error class that all specific application errors extend.
 */
export class AppError extends Error {
  public readonly code: string;
  public readonly statusCode: number;
  public readonly context?: Record<string, unknown>;

  constructor(
    message: string,
    code: string,
    statusCode: number,
    context?: Record<string, unknown>
  ) {
    super(message);
    this.name = this.constructor.name;
    this.code = code;
    this.statusCode = statusCode;
    this.context = context;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    if (typeof (Error as any).captureStackTrace === 'function') {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      (Error as any).captureStackTrace(this, this.constructor);
    }
  }
}

/** Thrown when a requested resource does not exist (404). */
export class NotFoundError extends AppError {
  constructor(
    message: string = 'Resource not found',
    context?: Record<string, unknown>
  ) {
    super(message, 'NOT_FOUND', 404, context);
  }
}

/** Thrown when authentication fails or is missing (401). */
export class UnauthorizedError extends AppError {
  constructor(
    message: string = 'Unauthorized',
    context?: Record<string, unknown>
  ) {
    super(message, 'UNAUTHORIZED', 401, context);
  }
}

/** Thrown when a user lacks required permissions for an action (403). */
export class ForbiddenError extends AppError {
  constructor(
    message: string = 'Forbidden',
    context?: Record<string, unknown>
  ) {
    super(message, 'FORBIDDEN', 403, context);
  }
}

/** Thrown when input data fails validation checks (422). */
export class ValidationError extends AppError {
  constructor(
    message: string = 'Validation failed',
    context?: Record<string, unknown>
  ) {
    super(message, 'VALIDATION_ERROR', 422, context);
  }
}

/** Thrown when an operation violates state constraints, like duplicate data (409). */
export class ConflictError extends AppError {
  constructor(
    message: string = 'Resource conflict',
    context?: Record<string, unknown>
  ) {
    super(message, 'CONFLICT', 409, context);
  }
}

/** Thrown when a transaction or payment gateway interaction fails (402). */
export class PaymentError extends AppError {
  constructor(
    message: string = 'Payment failed',
    context?: Record<string, unknown>
  ) {
    super(message, 'PAYMENT_ERROR', 402, context);
  }
}

/**
 * Type guard to check if an unknown error is an instance of AppError.
 * @param {unknown} error - The caught error
 * @returns {boolean} True if it is an AppError
 */
export function isAppError(error: unknown): error is AppError {
  return error instanceof AppError;
}

/**
 * Serializes an error into a standardized JSON payload for API responses.
 * @param {unknown} error - The caught error
 * @returns {object} Formatted error payload
 */
export function toErrorResponse(error: unknown) {
  if (isAppError(error)) {
    return {
      error: {
        message: error.message,
        code: error.code,
        context: error.context,
      },
    };
  }
  
  if (error instanceof Error) {
    return {
      error: {
        message: error.message,
        code: 'INTERNAL_SERVER_ERROR',
      },
    };
  }
  
  return {
    error: {
      message: 'An unknown error occurred',
      code: 'UNKNOWN_ERROR',
    },
  };
}