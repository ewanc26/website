// An occasional support card. Not shown in the first two weeks, at most once every 180 days, and "Don't show" turns it
// off for good. Stored in localStorage under one key and read defensively.

const KEY = "ewancroft:support";
const DAY = 24 * 60 * 60 * 1000;
export const FIRST_LAUNCH_DELAY_MS = 14 * DAY;
export const SHOW_INTERVAL_MS = 180 * DAY;

export interface SupportState {
  firstSeen: number | null;
  lastShown: number | null;
  optOut: boolean;
}

export const emptySupportState: SupportState = {
  firstSeen: null,
  lastShown: null,
  optOut: false,
};

const finite = (v: unknown): number | null =>
  typeof v === "number" && Number.isFinite(v) && v >= 0 ? v : null;

export function parseSupportState(raw: string | null): SupportState {
  if (!raw) return { ...emptySupportState };
  try {
    const data: unknown = JSON.parse(raw);
    if (typeof data !== "object" || data === null)
      return { ...emptySupportState };
    const d = data as Record<string, unknown>;
    return {
      firstSeen: finite(d.firstSeen),
      lastShown: finite(d.lastShown),
      optOut: d.optOut === true,
    };
  } catch {
    return { ...emptySupportState };
  }
}

export function isSupportDue(state: SupportState, now: number): boolean {
  if (state.optOut || state.firstSeen === null) return false;
  if (now - state.firstSeen < FIRST_LAUNCH_DELAY_MS) return false;
  return state.lastShown === null || now - state.lastShown >= SHOW_INTERVAL_MS;
}

function read(storage: Storage): SupportState {
  try {
    return parseSupportState(storage.getItem(KEY));
  } catch {
    return { ...emptySupportState };
  }
}

function write(storage: Storage, state: SupportState): void {
  try {
    storage.setItem(KEY, JSON.stringify(state));
  } catch {
    // Storage can be blocked; the card just won't be remembered.
  }
}

/** Records the visit and returns true when the card should show now (recording it as shown). */
export function checkSupportOnVisit(
  storage: Storage,
  now: number = Date.now(),
): boolean {
  const state = read(storage);
  if (state.firstSeen === null) state.firstSeen = now;
  const due = isSupportDue(state, now);
  if (due) state.lastShown = now;
  write(storage, state);
  return due;
}

export function turnOffSupport(storage: Storage): void {
  const state = read(storage);
  state.optOut = true;
  write(storage, state);
}
