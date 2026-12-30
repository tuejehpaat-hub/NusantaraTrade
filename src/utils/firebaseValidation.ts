// Validation constants synchronized verbatim with firebase-blueprint.json & firestore.rules
export const BLUEPRINT_ID_PATTERN = /^[a-zA-Z0-9_\-]+$/;
export const MAX_ID_LENGTH = 128;
export const MAX_FAVORITES = 50;
export const MAX_CERTS = 10;
export const MAX_SUPPLIERS = 20;
export const MAX_ALLOCATIONS = 20;
export const MAX_EMAIL_LENGTH = 160;
export const MAX_COMPANY_NAME_LENGTH = 140;
export const MAX_DISPLAY_NAME_LENGTH = 120;
export const MAX_SHORT_LABEL_LENGTH = 120;
export const MAX_NIB_LENGTH = 40;
export const MAX_PORT_LENGTH = 120;
export const MAX_REGION_LENGTH = 80;
export const MAX_BANK_LENGTH = 120;
export const MAX_ACCOUNT_LENGTH = 60;
export const MAX_PRICE_USD = 250000;
export const MAX_VOLUME_TON = 50000;
export const MAX_TOTAL_USD = 500000000;

export function isValidBlueprintId(id: string): boolean {
  return id.length >= 1 && id.length <= MAX_ID_LENGTH && BLUEPRINT_ID_PATTERN.test(id);
}

export function sanitizeBlueprintId(raw: string, fallback = 'item'): string {
  const cleaned = raw.trim().replace(/[^a-zA-Z0-9_\-]/g, '-').slice(0, MAX_ID_LENGTH);
  return cleaned.length > 0 ? cleaned : fallback;
}

export function clampString(value: string, maxLen: number): string {
  return value.trim().slice(0, maxLen);
}

export function clampNumber(value: number, min: number, max: number): number {
  if (!Number.isFinite(value)) return min;
  return Math.min(max, Math.max(min, value));
}

export function isValidBlueprintEmail(email: string): boolean {
  const trimmed = email.trim();
  return (
    trimmed.length >= 5 &&
    trimmed.length <= MAX_EMAIL_LENGTH &&
    /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(trimmed)
  );
}

export function sanitizeFavoriteIds(ids: string[]): string[] {
  const unique = new Set<string>();
  for (const id of ids) {
    if (isValidBlueprintId(id)) {
      unique.add(id);
      if (unique.size >= MAX_FAVORITES) break;
    }
  }
  return Array.from(unique);
}

export function isQuotaExceededError(error: unknown): boolean {
  const msg = error instanceof Error ? error.message : String(error);
  return msg.toLowerCase().includes('quota exceeded');
}

export function getFirebaseAuthErrorCode(error: unknown): string | null {
  if (typeof error === 'object' && error !== null && 'code' in error) {
    const code = (error as { code?: unknown }).code;
    if (typeof code === 'string' && code.length > 0) {
      return code;
    }
  }
  return null;
}
