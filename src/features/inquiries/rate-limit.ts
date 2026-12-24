const WINDOW_MS = 10 * 60 * 1000;
const MAX_ATTEMPTS = 5;
const MAX_VISITORS = 5000;

const attempts = new Map<string, number[]>();

/**
 * Slows down repeated submissions. Memory is separate for each server
 * instance, so this is a first line of defence, not a guarantee.
 */
export function isRateLimited(visitor: string, now: number): boolean {
  const recent = (attempts.get(visitor) ?? []).filter((time) => now - time < WINDOW_MS);
  if (recent.length >= MAX_ATTEMPTS) return true;
  if (attempts.size >= MAX_VISITORS) attempts.clear();
  attempts.set(visitor, [...recent, now]);
  return false;
}
