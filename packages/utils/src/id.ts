/**
 * Path: packages/utils/src/id.ts
 * Purpose: Global UUID v7 generation and validation for local-first sync compatibility.
 * Last Modified: 2026-05-30
 */

import { uuidv7 } from 'uuidv7';

/**
 * Generates a time-sortable UUID v7.
 * This ensures offline IDs created on devices can be sorted chronologically on the server.
 * @returns {string} A valid UUID v7 string
 */
export function generateId(): string {
  return uuidv7();
}

/**
 * Validates if a given string is a correctly formatted UUID.
 * @param {string} id - The string to validate
 * @returns {boolean} True if the string is a valid UUID
 */
export function isValidId(id: string): boolean {
  const uuidRegex =
    /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
  return uuidRegex.test(id);
}