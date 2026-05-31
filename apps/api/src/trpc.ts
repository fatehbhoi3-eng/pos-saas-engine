/**
 * Path: apps/api/src/trpc.ts
 * Purpose: Initializes tRPC and defines standard authentication middlewares.
 * Last Modified: 2026-05-31
 */

import { initTRPC, TRPCError } from '@trpc/server';
import { Context } from './context';

// Initialize tRPC with our custom Context type
const t = initTRPC.context<Context>().create();

// Base router for grouping endpoints
export const router = t.router;

// Public endpoints (e.g., Login, Ping)
export const publicProcedure = t.procedure;

// Protected endpoints (Requires a valid JWT token)
export const protectedProcedure = t.procedure.use(({ ctx, next }) => {
  if (!ctx.user) {
    throw new TRPCError({ 
      code: 'UNAUTHORIZED', 
      message: 'You must be logged in to perform this action' 
    });
  }

  return next({
    ctx: {
      // By returning the user here, TypeScript now guarantees 
      // that ctx.user will never be null inside a protected route!
      user: ctx.user,
    },
  });
});