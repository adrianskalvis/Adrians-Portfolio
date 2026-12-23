import { describe, expect, it } from "vitest";
import { REST, restCentre, restStart, rowIndex } from "./ideaRow";

describe("rowIndex", () => {
  it("rests on every card and reaches the last one", () => {
    for (let i = 0; i < 4; i += 1) {
      expect(rowIndex(restStart(i, 4) + 0.001, 4)).toBeCloseTo(i, 3);
      expect(rowIndex(restCentre(i, 4), 4)).toBeCloseTo(i, 5);
    }
    expect(rowIndex(1, 4)).toBe(3);
    expect(restStart(3, 4) + REST).toBeCloseTo(1, 5);
  });

  it("only ever moves forward, without jumps", () => {
    let before = 0;
    for (let t = 0; t <= 1; t += 0.01) {
      const now = rowIndex(t, 4);
      expect(now).toBeGreaterThanOrEqual(before);
      expect(now - before).toBeLessThan(0.1);
      before = now;
    }
  });
});
