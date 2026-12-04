const UUID_REGEX =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

/**
 * Validates whether the given string matches the standard 8-4-4-4-12 UUID format.
 */
export function isValidUuid(value: string): boolean {
  return UUID_REGEX.test(value.trim());
}

/**
 * Normalizes a UUID string by trimming whitespace and converting to lowercase.
 */
export function normalizeUuid(value: string): string {
  return value.trim().toLowerCase();
}
