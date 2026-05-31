/**
 * Path: packages/utils/src/dates.ts
 * Purpose: Standardized date handling enforcing ISO 8601 UTC across the platform.
 * Last Modified: 2026-05-30
 */

/**
 * Returns the current time as an ISO 8601 UTC string.
 * @returns {string} Current UTC timestamp
 */
export function nowUTC(): string {
  return new Date().toISOString();
}

/**
 * Converts any standard JavaScript Date object to an ISO 8601 UTC string.
 * @param {Date} date - The date object to convert
 * @returns {string} UTC ISO string
 */
export function toUTC(date: Date): string {
  return date.toISOString();
}

/**
 * Converts a UTC ISO string to a localized string for frontend display purposes ONLY.
 * @param {string} utcString - The UTC ISO string
 * @param {string} timezone - The target timezone (e.g., 'Asia/Kolkata')
 * @param {string} [locale='en-IN'] - The formatting locale
 * @returns {string} The localized display string
 */
export function toLocalDisplay(
  utcString: string,
  timezone: string,
  locale: string = 'en-IN'
): string {
  return new Date(utcString).toLocaleString(locale, { timeZone: timezone });
}

/**
 * Checks if a given UTC ISO string is in the past compared to right now.
 * @param {string} utcString - The UTC ISO string to evaluate
 * @returns {boolean} True if the timestamp has passed
 */
export function isExpired(utcString: string): boolean {
  return new Date(utcString).getTime() < Date.now();
}

/**
 * Calculates the exact number of full days between two UTC ISO timestamps.
 * @param {string} a - The first UTC ISO string
 * @param {string} b - The second UTC ISO string
 * @returns {number} Absolute number of days between the dates
 */
export function daysBetween(a: string, b: string): number {
  const dateA = new Date(a).getTime();
  const dateB = new Date(b).getTime();
  const diffInMs = Math.abs(dateB - dateA);
  return Math.floor(diffInMs / (1000 * 60 * 60 * 24));
}