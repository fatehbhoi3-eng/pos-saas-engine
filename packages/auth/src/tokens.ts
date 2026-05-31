/**
 * Path: packages/auth/src/tokens.ts
 * Purpose: Secure JWT creation, verification, and decoding utilities.
 * Last Modified: 2026-05-30
 */

import jwt from 'jsonwebtoken';
import {
  AccessTokenPayload,
  RefreshTokenPayload,
  TerminalTokenPayload,
  TokenType,
} from './types';

/**
 * Signs a short-lived access token for API authentication.
 */
export function signAccessToken(
  payload: Omit<AccessTokenPayload, 'iat' | 'exp' | 'type'>,
  secret: string
): string {
  return jwt.sign({ ...payload, type: TokenType.ACCESS }, secret, {
    expiresIn: '15m', // 15 minutes for maximum security
  });
}

/**
 * Signs a long-lived refresh token for generating new access tokens.
 */
export function signRefreshToken(
  payload: Omit<RefreshTokenPayload, 'iat' | 'exp' | 'type'>,
  secret: string
): string {
  return jwt.sign({ ...payload, type: TokenType.REFRESH }, secret, {
    expiresIn: '30d', // 30 days
  });
}

/**
 * Signs a very long-lived token specifically for physical POS terminals.
 */
export function signTerminalToken(
  payload: Omit<TerminalTokenPayload, 'iat' | 'exp' | 'type'>,
  secret: string
): string {
  return jwt.sign({ ...payload, type: TokenType.TERMINAL }, secret, {
    expiresIn: '90d', // 90 days for uninterrupted physical store operations
  });
}

/**
 * Verifies a token's cryptographic signature and expiration date.
 * Throws an error if invalid or expired.
 */
export function verifyToken<T>(token: string, secret: string): T {
  return jwt.verify(token, secret) as T;
}

/**
 * Decodes a token WITHOUT verifying the signature.
 * DANGEROUS: Only use this on the frontend to read non-sensitive data (like checking a user's role) from a token that the backend already verified.
 */
export function decodeTokenUnsafe<T>(token: string): T | null {
  return jwt.decode(token) as T | null;
}