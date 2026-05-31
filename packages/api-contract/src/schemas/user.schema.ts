/**
 * Path: packages/api-contract/src/schemas/user.schema.ts
 * Staff and authentication validation schemas.
 * Last Modified: 2026-05-30
 */

import { z } from 'zod';
import { emailSchema, phoneSchema } from '@pos/utils';
import { UserRole } from '@pos/auth';

export const UserBaseSchema = z.object({
  tenantId: z.string().uuid('Invalid Tenant ID'),
  branchId: z.string().uuid('Invalid Branch ID').nullable().optional(), // Nullable for Super/Sub Admins
  role: z.nativeEnum(UserRole),
  name: z.string().min(2, 'Name is required').max(100),
  email: emailSchema,
  phone: phoneSchema.nullable().optional(),
  pin: z.string().regex(/^\d{4,6}$/, 'PIN must be 4 to 6 digits').nullable().optional(),
  isActive: z.boolean().default(true),
});

export const CreateUserSchema = UserBaseSchema.extend({
  password: z.string().min(8, 'Password must be at least 8 characters'),
});

export const UpdateUserSchema = UserBaseSchema.partial().omit({ tenantId: true });

export const UserResponseSchema = UserBaseSchema.extend({
  id: z.string().uuid('Invalid User ID'),
  createdAt: z.string().datetime(),
  lastLoginAt: z.string().datetime().nullable().optional(),
});

export const LoginSchema = z.object({
  email: emailSchema,
  password: z.string().min(1, 'Password is required'),
});

export const LoginResponseSchema = z.object({
  user: UserResponseSchema,
  accessToken: z.string(),
  // Refresh token is usually set as an HTTP-only cookie, 
  // but we might return it here for mobile apps
  refreshToken: z.string().optional(), 
});

export const ChangePasswordSchema = z.object({
  currentPassword: z.string().min(1, 'Current password is required'),
  newPassword: z.string().min(8, 'New password must be at least 8 characters'),
});

export type CreateUserInput = z.infer<typeof CreateUserSchema>;
export type UpdateUserInput = z.infer<typeof UpdateUserSchema>;
export type UserResponse = z.infer<typeof UserResponseSchema>;
export type LoginInput = z.infer<typeof LoginSchema>;
export type ChangePasswordInput = z.infer<typeof ChangePasswordSchema>;