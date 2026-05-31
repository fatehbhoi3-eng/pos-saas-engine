/**
 * Path: packages/auth/src/types.ts
 * Purpose: Type definitions for JWT payloads and Role-Based Access Control (RBAC).
 * Last Modified: 2026-05-30
 */

export enum TokenType {
  ACCESS = 'ACCESS',
  REFRESH = 'REFRESH',
  TERMINAL = 'TERMINAL',
  INVITE = 'INVITE',
}

export enum UserRole {
  SUPER_ADMIN = 'SUPER_ADMIN',
  SUB_ADMIN = 'SUB_ADMIN',
  TENANT_OWNER = 'TENANT_OWNER',
  BRANCH_MANAGER = 'BRANCH_MANAGER',
  HEAD_CASHIER = 'HEAD_CASHIER',
  CASHIER = 'CASHIER',
  KITCHEN_STAFF = 'KITCHEN_STAFF',
  INVENTORY_STAFF = 'INVENTORY_STAFF',
  REPORT_VIEWER = 'REPORT_VIEWER',
}

export interface BaseTokenPayload {
  type: TokenType;
  iat?: number;
  exp?: number;
}

export interface AccessTokenPayload extends BaseTokenPayload {
  type: TokenType.ACCESS;
  userId: string;
  tenantId: string;
  branchId?: string; // Optional: Super/Sub admins might not be tied to a specific branch
  role: UserRole;
}

export interface RefreshTokenPayload extends BaseTokenPayload {
  type: TokenType.REFRESH;
  userId: string;
  tenantId: string;
}

export interface TerminalTokenPayload extends BaseTokenPayload {
  type: TokenType.TERMINAL;
  terminalId: string;
  tenantId: string;
  branchId: string;
}