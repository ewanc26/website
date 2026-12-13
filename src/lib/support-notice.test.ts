import assert from "node:assert/strict";
import { test } from "node:test";
import {
  FIRST_LAUNCH_DELAY_MS,
  SHOW_INTERVAL_MS,
  checkSupportOnVisit,
  isSupportDue,
  parseSupportState,
  turnOffSupport,
} from "./support-notice.ts";

const DAY = 24 * 60 * 60 * 1000;
const T0 = 1_000_000_000_000;

function memoryStorage(): Storage {
  const map = new Map<string, string>();
  return {
    getItem: (k: string) => map.get(k) ?? null,
    setItem: (k: string, v: string) => void map.set(k, String(v)),
  } as unknown as Storage;
}

test("no card in the first two weeks, then one", () => {
  const s = { firstSeen: T0, lastShown: null, optOut: false };
  assert.equal(isSupportDue(s, T0 + FIRST_LAUNCH_DELAY_MS - 1), false);
  assert.equal(isSupportDue(s, T0 + FIRST_LAUNCH_DELAY_MS), true);
});

test("at most once every 180 days", () => {
  const shown = T0 + FIRST_LAUNCH_DELAY_MS;
  const s = { firstSeen: T0, lastShown: shown, optOut: false };
  assert.equal(isSupportDue(s, shown + SHOW_INTERVAL_MS - 1), false);
  assert.equal(isSupportDue(s, shown + SHOW_INTERVAL_MS), true);
});

test("damaged storage is ignored", () => {
  const empty = { firstSeen: null, lastShown: null, optOut: false };
  assert.deepEqual(parseSupportState("not json"), empty);
  assert.deepEqual(parseSupportState("[1]"), empty);
  assert.deepEqual(
    parseSupportState('{"firstSeen":"x","lastShown":-1,"optOut":"yes"}'),
    empty,
  );
});

test("records a visit, shows once when due, and respects the opt-out", () => {
  const storage = memoryStorage();
  assert.equal(checkSupportOnVisit(storage, T0), false);
  assert.equal(checkSupportOnVisit(storage, T0 + FIRST_LAUNCH_DELAY_MS), true);
  assert.equal(
    checkSupportOnVisit(storage, T0 + FIRST_LAUNCH_DELAY_MS + DAY),
    false,
  );
  turnOffSupport(storage);
  assert.equal(checkSupportOnVisit(storage, T0 + 1000 * DAY), false);
});
