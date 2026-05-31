/**
 * Path: apps/api/src/context.ts
 * Purpose: Builds the tRPC context (Authentication + Database Injection).
 * Last Modified: 2026-05-31
 */

import { inferAsyncReturnType } from '@trpc/server';
import * as trpcExpress from '@trpc/server/adapters/express';
import { prisma } from '@pos/db-cloud';
import { AccessTokenPayload, verifyToken } from '@pos/auth'

export const createContext = async ({
  req,
  res,
}: trpcExpress.CreateExpressContextOptions) => {
  // 1. Extract the token from the standard 'Authorization: Bearer <token>' header
  const authHeader = req.headers.authorization;
  let user: AccessTokenPayload | null = null;

  if (authHeader && authHeader.startsWith('Bearer ')) {
    const token = authHeader.split(' ')[1];
    try {
      // In production, this secret comes from your .env file
      const secret = process.env.JWT_SECRET || 'super-secret-dev-key';
      user = verifyToken<AccessTokenPayload>(token, secret);
    } catch (error) {
      // If the token is expired or invalid, we leave the user as null.
      // The protected routes will automatically block them later.
    }
  }

  // 2. Return the context object that will be available in every API route
  return {
    req,
    res,
    prisma, // Injects the database directly into the route!
    user,   // The currently logged-in staff member (or null)
  };
};

export type Context = inferAsyncReturnType<typeof createContext>;