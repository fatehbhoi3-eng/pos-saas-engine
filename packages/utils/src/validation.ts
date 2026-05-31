/**
 * Path: packages/utils/src/validation.ts
 * Purpose: Reusable Zod schemas for shared input validation.
 * Last Modified: 2026-05-30
 */

import { z } from 'zod';

/**
 * Validates standard and international phone numbers (E.164 format).
 */
export const phoneSchema = z
  .string()
  .regex(/^\+?[1-9]\d{1,14}$/, 'Invalid phone number format');

/**
 * Standard email validation schema.
 */
export const emailSchema = z.string().email('Invalid email format');

/**
 * Validates 3-letter uppercase currency codes (e.g., INR, USD).
 */
export const currencyCodeSchema = z.string().length(3).toUpperCase();

/**
 * Validates against IANA timezone strings natively supported by the environment.
 */
export const timezoneSchema = z.string()..refine((tz: string) => {
  try {
    Intl.DateTimeFormat(undefined, { timeZone: tz });
    return true;
  } catch (error) {
    return false;
  }
}, 'Invalid timezone');

/**
 * Reusable schema for API pagination queries.
 */
export const paginationSchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(20),
  cursor: z.string().optional(),
});