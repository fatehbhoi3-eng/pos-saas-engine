/**
 * Path: packages/api-contract/src/schemas/sync.schema.ts
 * Purpose: Validation schemas for the Local-First CRDT push/pull sync engine.
 * Last Modified: 2026-05-30
 */

import { z } from 'zod';

export const SyncOperationSchema = z.enum(['INSERT', 'UPDATE', 'DELETE']);

export const SyncRecordSchema = z.object({
  id: z.string().uuid(),
  table: z.string().min(1),
  operation: SyncOperationSchema,
  // The actual row data being synced
  payload: z.record(z.string(), z.any()), 
  // ISO timestamp of when the local device made the change
  timestamp: z.string().datetime(),
  // The terminal's known server version for this record (for conflict resolution)
  serverVersion: z.number().int().min(0),
});

export const SyncPushSchema = z.object({
  terminalId: z.string().uuid(),
  tenantId: z.string().uuid(),
  branchId: z.string().uuid(),
  records: z.array(SyncRecordSchema).max(500, 'Batch size cannot exceed 500 records'),
});

export const SyncPullSchema = z.object({
  terminalId: z.string().uuid(),
  branchId: z.string().uuid(),
  since: z.string().datetime().optional(), // Fetch changes after this timestamp
});

export type SyncRecord = z.infer<typeof SyncRecordSchema>;
export type SyncPushInput = z.infer<typeof SyncPushSchema>;
export type SyncPullInput = z.infer<typeof SyncPullSchema>;