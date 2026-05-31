/**
 * Path: packages/auth/src/permissions.ts
 * Purpose: Centralized Role-Based Access Control (RBAC) permission matrix and evaluation logic.
 * Last Modified: 2026-05-30
 */

import { UserRole } from './types';

/**
 * Union type of all possible actions in the POS system.
 */
export type PermissionAction =
  | 'order:create'
  | 'order:void'
  | 'order:refund'
  | 'order:discount'
  | 'discount:apply_above_threshold'
  | 'cash_drawer:open'
  | 'menu:edit'
  | 'staff:manage'
  | 'inventory:manage'
  | 'report:view'
  | 'report:export'
  | 'settings:billing'
  | 'tenant:manage';

/**
 * The master permission matrix mapping every action to the roles allowed to perform it.
 */
const PERMISSIONS: Record<PermissionAction, UserRole[]> = {
  'order:create': [
    UserRole.SUPER_ADMIN,
    UserRole.TENANT_OWNER,
    UserRole.BRANCH_MANAGER,
    UserRole.HEAD_CASHIER,
    UserRole.CASHIER,
  ],
  'order:void': [
    UserRole.SUPER_ADMIN,
    UserRole.TENANT_OWNER,
    UserRole.BRANCH_MANAGER,
    UserRole.HEAD_CASHIER,
  ],
  'order:refund': [
    UserRole.SUPER_ADMIN,
    UserRole.TENANT_OWNER,
    UserRole.BRANCH_MANAGER,
  ],
  'order:discount': [
    UserRole.SUPER_ADMIN,
    UserRole.TENANT_OWNER,
    UserRole.BRANCH_MANAGER,
    UserRole.HEAD_CASHIER,
    UserRole.CASHIER,
  ],
  'discount:apply_above_threshold': [
    UserRole.SUPER_ADMIN,
    UserRole.TENANT_OWNER,
    UserRole.BRANCH_MANAGER,
  ],
  'cash_drawer:open': [
    UserRole.SUPER_ADMIN,
    UserRole.TENANT_OWNER,
    UserRole.BRANCH_MANAGER,
    UserRole.HEAD_CASHIER,
    UserRole.CASHIER,
  ],
  'menu:edit': [
    UserRole.SUPER_ADMIN,
    UserRole.SUB_ADMIN,
    UserRole.TENANT_OWNER,
    UserRole.BRANCH_MANAGER,
  ],
  'staff:manage': [
    UserRole.SUPER_ADMIN,
    UserRole.SUB_ADMIN,
    UserRole.TENANT_OWNER,
    UserRole.BRANCH_MANAGER,
  ],
  'inventory:manage': [
    UserRole.SUPER_ADMIN,
    UserRole.TENANT_OWNER,
    UserRole.BRANCH_MANAGER,
    UserRole.INVENTORY_STAFF,
  ],
  'report:view': [
    UserRole.SUPER_ADMIN,
    UserRole.SUB_ADMIN,
    UserRole.TENANT_OWNER,
    UserRole.BRANCH_MANAGER,
    UserRole.HEAD_CASHIER,
    UserRole.REPORT_VIEWER,
  ],
  'report:export': [
    UserRole.SUPER_ADMIN,
    UserRole.SUB_ADMIN,
    UserRole.TENANT_OWNER,
    UserRole.BRANCH_MANAGER,
    UserRole.REPORT_VIEWER,
  ],
  'settings:billing': [
    UserRole.SUPER_ADMIN,
    UserRole.SUB_ADMIN,
    UserRole.TENANT_OWNER,
  ],
  'tenant:manage': [
    UserRole.SUPER_ADMIN,
    UserRole.SUB_ADMIN,
  ],
};

/**
 * List of sensitive actions that always require a manager's PIN,
 * even if the currently logged-in user technically has the role.
 */
const REQUIRES_PIN_ACTIONS: Set<PermissionAction> = new Set([
  'order:void',
  'order:refund',
  'discount:apply_above_threshold',
  'settings:billing',
]);

/**
 * Checks if a specific role is authorized to perform a given action.
 * @param {UserRole} role - The role of the user attempting the action
 * @param {PermissionAction} action - The action being attempted
 * @returns {boolean} True if authorized
 */
export function hasPermission(role: UserRole, action: PermissionAction): boolean {
  const allowedRoles = PERMISSIONS[action];
  if (!allowedRoles) return false;
  return allowedRoles.includes(role);
}

/**
 * Checks if a given action requires an explicit Manager PIN override.
 * @param {PermissionAction} action - The action being attempted
 * @returns {boolean} True if a PIN is required
 */
export function requiresManagerPin(action: PermissionAction): boolean {
  return REQUIRES_PIN_ACTIONS.has(action);
}