// Run with: node --test
import test from "node:test";
import assert from "node:assert/strict";
import {
  formatTimer,
  parseFocusMins,
  readTimer,
  msLeft,
} from "./pomodoro.js";

test("a saved timer restores as fresh, running, paused, expired or done", () => {
  const at = (saved) => msLeft(readTimer(saved, 25), 10_000);
  assert.equal(at(null), 25 * 60000);
  assert.equal(at({ mins: 60, endsAt: 15_500, left: null }), 5_500);
  assert.equal(at({ mins: 60, endsAt: null, left: 1234 }), 1234);
  assert.equal(at({ mins: 60, endsAt: 9_000, left: null }), 0);
  assert.equal(at({ mins: 60, endsAt: null, left: 0 }), 0);
  assert.deepEqual(readTimer({ mins: 999, endsAt: "x", left: -1 }, 5), {
    mins: 5,
    endsAt: null,
    left: null,
  });
});

test("parseFocusMins accepts whole minutes from 1 to 240 only", () => {
  for (const ok of ["1", "25", "60", "240"])
    assert.equal(parseFocusMins(ok), Number(ok));
  for (const bad of ["", " ", "0", "-5", "1.5", "241", "abc"])
    assert.equal(parseFocusMins(bad), null, bad);
});

test("formatTimer shows hours from 60 minutes up", () => {
  assert.equal(formatTimer(0), "00:00");
  assert.equal(formatTimer(25 * 60), "25:00");
  assert.equal(formatTimer(3599), "59:59");
  assert.equal(formatTimer(3600), "1:00:00");
  assert.equal(formatTimer(240 * 60), "4:00:00");
});
