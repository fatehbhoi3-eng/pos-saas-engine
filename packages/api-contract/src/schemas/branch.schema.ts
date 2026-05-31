/**
 * Path: packages/api-contract/src/schemas/branch.schema.ts
 * Purpose: Zod validation schemas for Branch (Physical Location) data.
 * Last Modified: 2026-05-30
 */

import { z } from 'zod';
import { phoneSchema, timezoneSchema } from '@pos/utils';

export const BranchBaseSchema = z.object({
  tenantId: z.string().uuid('Invalid Tenant ID'),
  name: z.string().min(2, 'Branch name must be at least 2 characters').max(100),
  address: z.string().min(5, 'Address is required').max(255),
  phone: phoneSchema,
  timezone: timezoneSchema,
  isActive: z.boolean().default(true),
  // settings is a flexible JSON object for branch-specific overrides (like receipt footers)
  settings: z.record(z.string(), z.any()).default({}), 
});

export const CreateBranchSchema = BranchBaseSchema;

export const UpdateBranchSchema = BranchBaseSchema.partial().omit({ tenantId: true }); // tenantId cannot be changed

export const BranchResponseSchema = BranchBaseSchema.extend({
  id: z.string().uuid('Invalid Branch ID'),
  createdAt: z.string().datetime(),
});

export type CreateBranchInput = z.infer<typeof CreateBranchSchema>;
export type UpdateBranchInput = z.infer<typeof UpdateBranchSchema>;
export type BranchResponse = z.infer<typeof BranchResponseSchema>;