/**
 * Path: packages/api-contract/src/schemas/order.schema.ts
 * Purpose: Order lifecycle and cart item validation schemas.
 * Last Modified: 2026-05-30
 */

import { z } from 'zod';
import { PaymentMethod } from './payment.schema';

export enum OrderStatus {
  OPEN = 'OPEN',
  SUBMITTED = 'SUBMITTED',
  PAID = 'PAID',
  VOIDED = 'VOIDED',
  REFUNDED = 'REFUNDED',
}

export enum OrderType {
  DINE_IN = 'DINE_IN',
  TAKEAWAY = 'TAKEAWAY',
  DELIVERY = 'DELIVERY',
  DRIVE_THROUGH = 'DRIVE_THROUGH',
}

export const OrderItemSchema = z.object({
  id: z.string().uuid().optional(),
  productId: z.string().uuid('Invalid Product ID'),
  variantId: z.string().uuid('Invalid Variant ID').nullable().optional(),
  productName: z.string(), // Snapshot of the name at the exact time of order
  quantity: z.number().int().min(1),
  unitPrice: z.number().int('Unit price must be integer (paise/cents)'),
  totalPrice: z.number().int('Total price must be integer (paise/cents)'),
  modifiersSnapshot: z.record(z.string(), z.any()).default({}), // Snapshot of selected modifiers
  discounts: z.array(z.record(z.string(), z.any())).default([]), // Snapshot of applied discounts
  notes: z.string().max(255).nullable().optional(),
  kitchenStatus: z.enum(['PENDING', 'SENT', 'PREPARING', 'READY', 'SERVED']).default('PENDING'),
});

export const OrderBaseSchema = z.object({
  tenantId: z.string().uuid('Invalid Tenant ID'),
  branchId: z.string().uuid('Invalid Branch ID'),
  terminalId: z.string().uuid('Invalid Terminal ID'),
  tableId: z.string().uuid('Invalid Table ID').nullable().optional(),
  cashierId: z.string().uuid('Invalid Cashier ID'),
  customerId: z.string().uuid('Invalid Customer ID').nullable().optional(),
  type: z.nativeEnum(OrderType),
  status: z.nativeEnum(OrderStatus).default(OrderStatus.OPEN),
  
  // All financials stored safely in minor units (paise/cents)
  subtotal: z.number().int('Subtotal must be integer'),
  taxAmount: z.number().int('Tax amount must be integer'),
  discountAmount: z.number().int('Discount amount must be integer').default(0),
  totalAmount: z.number().int('Total amount must be integer'),
  
  paymentMethod: z.nativeEnum(PaymentMethod).nullable().optional(),
  notes: z.string().max(500).nullable().optional(),
});

export const CreateOrderSchema = OrderBaseSchema.extend({
  items: z.array(OrderItemSchema).min(1, 'An order must have at least one item'),
});

// For updates, we can optionally update items, status, or financials
export const UpdateOrderSchema = OrderBaseSchema.partial().omit({ 
  tenantId: true, 
  branchId: true, 
  terminalId: true 
}).extend({
  items: z.array(OrderItemSchema).optional(),
});

export const OrderResponseSchema = OrderBaseSchema.extend({
  id: z.string().uuid('Invalid Order ID'),
  items: z.array(OrderItemSchema),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime(),
});

export type OrderItemInput = z.infer<typeof OrderItemSchema>;
export type CreateOrderInput = z.infer<typeof CreateOrderSchema>;
export type UpdateOrderInput = z.infer<typeof UpdateOrderSchema>;
export type OrderResponse = z.infer<typeof OrderResponseSchema>;