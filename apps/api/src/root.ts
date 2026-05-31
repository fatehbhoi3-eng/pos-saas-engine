/**
 * Path: apps/api/src/root.ts
 * Purpose: The Master tRPC Router. All sub-routers will be merged here.
 * Last Modified: 2026-05-31
 */

import { router, publicProcedure } from './trpc';

export const appRouter = router({
  // A simple public endpoint to verify the server is running
  healthCheck: publicProcedure.query(() => {
    return { 
      status: 'ok', 
      timestamp: new Date().toISOString(),
      message: 'Khatushyamji POS API is fully operational'
    };
  }),
});

// This type is the secret sauce of tRPC! 
// Your React frontend will import this type to know EXACTLY what the API looks like.
export type AppRouter = typeof appRouter;