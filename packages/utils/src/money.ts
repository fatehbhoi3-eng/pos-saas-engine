/**
 * Path: packages/utils/src/money.ts
 * Purpose: Safe money calculations and formatting. Enforces the rule that all money is stored in minor units (paise/cents).
 * Last Modified: 2026-05-30
 */

/**
 * Converts a major currency unit (e.g., Rupees/Dollars) to minor units (e.g., Paise/Cents).
 * Safely handles floating-point math by rounding to the nearest integer.
 * @param {number} amount - The amount in major units
 * @param {number} [decimals=2] - The number of decimal places for the currency
 * @returns {number} The integer amount in minor units
 */
export function toMinorUnits(amount: number, decimals: number = 2): number {
  return Math.round(amount * Math.pow(10, decimals));
}

/**
 * Converts minor units (e.g., Paise) back to major units (e.g., Rupees) for display.
 * @param {number} amount - The integer amount in minor units
 * @param {number} [decimals=2] - The number of decimal places for the currency
 * @returns {number} The float amount in major units
 */
export function fromMinorUnits(amount: number, decimals: number = 2): number {
  return amount / Math.pow(10, decimals);
}

/**
 * Formats a minor unit amount into a localized currency string (e.g., ₹149.50).
 * @param {number} amount - The integer amount in minor units
 * @param {string} currency - The 3-letter currency code (e.g., 'INR', 'USD')
 * @param {string} [locale='en-IN'] - The locale for formatting
 * @returns {string} The formatted currency string
 */
export function formatCurrency(
  amount: number,
  currency: string,
  locale: string = 'en-IN'
): string {
  const majorAmount = fromMinorUnits(amount, 2);
  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency: currency,
  }).format(majorAmount);
}

/**
 * Safely adds two monetary values in minor units.
 * @param {number} a - First amount in minor units
 * @param {number} b - Second amount in minor units
 * @returns {number} The summed integer amount in minor units
 */
export function addMoney(a: number, b: number): number {
  return Math.round(a + b);
}

/**
 * Safely subtracts two monetary values in minor units.
 * @param {number} a - Amount to subtract from in minor units
 * @param {number} b - Amount to subtract in minor units
 * @returns {number} The resulting integer amount in minor units
 */
export function subtractMoney(a: number, b: number): number {
  return Math.round(a - b);
}

/**
 * Safely multiplies a monetary value by a numeric multiplier.
 * @param {number} amount - The base amount in minor units
 * @param {number} multiplier - The numeric multiplier (e.g., quantity)
 * @returns {number} The resulting integer amount in minor units
 */
export function multiplyMoney(amount: number, multiplier: number): number {
  return Math.round(amount * multiplier);
}