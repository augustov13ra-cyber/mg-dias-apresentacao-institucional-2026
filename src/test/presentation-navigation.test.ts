import { describe, expect, it } from "vitest";

import {
  clampSlideIndex,
  moveSlideIndex,
  slideIndexFromParam,
} from "@/lib/presentation-navigation";

describe("presentation navigation", () => {
  it("converts the one-based URL parameter into a slide index", () => {
    expect(slideIndexFromParam(1, 13)).toBe(0);
    expect(slideIndexFromParam(13, 13)).toBe(12);
  });

  it("clamps invalid URL values to the available slides", () => {
    expect(slideIndexFromParam(-4, 13)).toBe(0);
    expect(slideIndexFromParam(99, 13)).toBe(12);
    expect(clampSlideIndex(Number.NaN, 13)).toBe(0);
  });

  it("moves forward and backward without leaving the deck", () => {
    expect(moveSlideIndex(0, 1, 13)).toBe(1);
    expect(moveSlideIndex(4, -1, 13)).toBe(3);
    expect(moveSlideIndex(0, -1, 13)).toBe(0);
    expect(moveSlideIndex(12, 1, 13)).toBe(12);
  });
});
