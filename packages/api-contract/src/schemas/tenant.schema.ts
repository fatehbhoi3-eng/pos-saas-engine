/**
 * Path: packages/api-contract/src/schemas/tenant.schema.ts
 * Purpose: Zod validation schemas for Tenant (Restaurant Chain) data.
 * Last Modified: 2026-05-30
 */

import { z } from 'zod';
import { currencyCodeSchema, timezoneSchema } from '@pos/utils';

export const TenantBaseSchema = z.object({
  name: z.string().min(2, 'Tenant name must be at least 2 characters').max(100),
  slug: z.string().min(2).max(50).regex(/^[a-z0-9-]+$/, 'Slug must be lowercase alphanumeric and hyphens only'),
  logoUrl: z.string().url('Must be a valid URL').nullable().optional(),
  primaryColor: z.string().regex(/^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$/, 'Must be a valid hex color').default('#000000'),
  currency: currencyCodeSchema,
  timezone: timezoneSchema,
  country: z.string().length(2, 'Must be a 2-letter ISO country code').toUpperCase(),
  subscriptionPlan: z.enum(['STARTER', 'GROWTH', 'BUSINESS', 'ENTERPRISE', 'RESELLER']).default('STARTER'),
  subscriptionStatus: z.enum(['ACTIVE', 'PAST_DUE', 'SUSPENDED', 'CANCELED']).default('ACTIVE'),
  isActive: z.boolean().default(true),
});

export const CreateTenantSchema = TenantBaseSchema;

export const UpdateTenantSchema = TenantBaseSchema.partial();

export const TenantResponseSchema = TenantBaseSchema.extend({
  id: z.string().uuid('Invalid Tenant ID'),
  createdAt: z.string().datetime(), // ISO 8601 UTC string
});

export type CreateTenantInput = z.infer<typeof CreateTenantSchema>;
export type UpdateTenantInput = z.infer<typeof UpdateTenantSchema>;
export type TenantResponse = z.infer<typeof TenantResponseSchema>;