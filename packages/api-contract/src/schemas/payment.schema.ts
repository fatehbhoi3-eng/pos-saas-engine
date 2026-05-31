/**
 * Path: packages/api-contract/src/schemas/payment.schema.ts
 * Purpose: Payment initialization, completion, and refund validation schemas.
 * Last Modified: 2026-05-30
 */

import { z } from 'zod';
import { currencyCodeSchema } from '@pos/utils';

export enum PaymentMethod {
  CASH = 'CASH',
  CARD = 'CARD',
  UPI = 'UPI',
  CONTACTLESS = 'CONTACTLESS',
  SPLIT = 'SPLIT',
  LOYALTY = 'LOYALTY',
  GIFT_CARD = 'GIFT_CARD',
  CORPORATE = 'CORPORATE',
}

export const InitiatePaymentSchema = z.object({
  orderId: z.string().uuid('Invalid Order ID'),
  method: z.nativeEnum(PaymentMethod),
  amount: z.number().int('Amount must be an integer (paise/cents)').positive(),
  currency: currencyCodeSchema,
});

export const PaymentResultSchema = z.object({
  transactionId: z.string(),
  status: z.enum(['SUCCESS', 'FAILED', 'PENDING']),
  // Store the raw response from Stripe/Razorpay/PineLabs for audit purposes
  gatewayResponse: z.record(z.string(), z.any()).optional(), 
  last4: z.string().length(4, 'Must be exactly 4 digits').nullable().optional(),
});

export const RefundSchema = z.object({
  transactionId: z.string().min(1, 'Transaction ID is required'),
  amount: z.number().int('Amount must be an integer (paise/cents)').positive(),
  reason: z.string().min(5, 'A valid reason is required for refunds').max(255),
  managerPin: z.string().regex(/^\d{4,6}$/, 'PIN must be 4 to 6 digits').optional(), // Optional if the user is already a manager
});

export const VoidSchema = z.object({
  orderId: z.string().uuid('Invalid Order ID'),
  reason: z.string().min(5, 'A valid reason is required for voids').max(255),
  managerPin: z.string().regex(/^\d{4,6}$/, 'PIN must be 4 to 6 digits').optional(),
});

export type InitiatePaymentInput = z.infer<typeof InitiatePaymentSchema>;
export type PaymentResultInput = z.infer<typeof PaymentResultSchema>;
export type RefundInput = z.infer<typeof RefundSchema>;
export type VoidInput = z.infer<typeof VoidSchema>;