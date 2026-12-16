/**
 * Counters are held in memory, so each server instance keeps its own and a
 * restart clears them. That is enough to stop repeat clicks and basic spam.
 */
const counters = new Map<string, { count: number; expiresAt: number }>();

/** Counts one hit and reports whether the caller is still within the limit. */
export function withinLimit(key: string, { max, windowMs }: { max: number; windowMs: number }) {
  const now = Date.now();
  for (const [storedKey, { expiresAt }] of counters) {
    if (expiresAt <= now) counters.delete(storedKey);
  }

  const counter = counters.get(key) ?? { count: 0, expiresAt: now + windowMs };
  counter.count += 1;
  counters.set(key, counter);
  return counter.count <= max;
}

/** Forgets a key, so an inquiry that failed to send can be sent again. */
export function clearLimit(key: string) {
  counters.delete(key);
}
