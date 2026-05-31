/**
 * Path: packages/api-contract/src/schemas/product.schema.ts
 * Menu items, variants, and modifiers validation schemas.
 * Last Modified: 2026-05-30
 */

import { z } from 'zod';

export const VariantSchema = z.object({
  id: z.string().uuid().optional(), // Optional for creation before DB insert
  name: z.string().min(1, 'Variant name is required'),
  priceModifier: z.number().int('Price must be an integer (paise/cents)'),
  isDefault: z.boolean().default(false),
  isAvailable: z.boolean().default(true),
  sortOrder: z.number().int().default(0),
});

export const ModifierSchema = z.object({
  id: z.string().uuid().optional(),
  name: z.string().min(1, 'Modifier name is required'),
  priceModifier: z.number().int('Price must be an integer (paise/cents)'),
  isDefault: z.boolean().default(false),
  isAvailable: z.boolean().default(true),
  sortOrder: z.number().int().default(0),
});

export const ModifierGroupSchema = z.object({
  id: z.string().uuid().optional(),
  name: z.string().min(1, 'Group name is required (e.g. Spice Level)'),
  minSelections: z.number().int().min(0).default(0),
  maxSelections: z.number().int().min(1).default(1),
  isRequired: z.boolean().default(false),
  sortOrder: z.number().int().default(0),
  modifiers: z.array(ModifierSchema),
});

export const ProductBaseSchema = z.object({
  tenantId: z.string().uuid('Invalid Tenant ID'),
  categoryId: z.string().uuid('Invalid Category ID'),
  taxCategoryId: z.string().uuid('Invalid Tax Category ID'),
  name: z.string().min(2, 'Product name is required').max(150),
  description: z.string().max(500).nullable().optional(),
  imageUrl: z.string().url('Must be a valid URL').nullable().optional(),
  basePrice: z.number().int('Base price must be an integer (paise/cents)').min(0),
  isAvailable: z.boolean().default(true),
  // Flexible JSON for things like "only available during breakfast"
  availabilitySchedule: z.record(z.string(), z.any()).nullable().optional(), 
  sortOrder: z.number().int().default(0),
});

export const CreateProductSchema = ProductBaseSchema.extend({
  variants: z.array(VariantSchema).default([]),
  modifierGroups: z.array(ModifierGroupSchema).default([]),
});

export const UpdateProductSchema = ProductBaseSchema.partial().omit({ tenantId: true }).extend({
  variants: z.array(VariantSchema).optional(),
  modifierGroups: z.array(ModifierGroupSchema).optional(),
});

export const ProductResponseSchema = ProductBaseSchema.extend({
  id: z.string().uuid('Invalid Product ID'),
  variants: z.array(VariantSchema),
  modifierGroups: z.array(ModifierGroupSchema),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime(),
});

export type CreateProductInput = z.infer<typeof CreateProductSchema>;
export type UpdateProductInput = z.infer<typeof UpdateProductSchema>;
export type ProductResponse = z.infer<typeof ProductResponseSchema>;