export function clampSlideIndex(value: number, total: number) {
  if (!Number.isFinite(value) || total <= 0) return 0;
  return Math.min(Math.max(Math.trunc(value), 0), total - 1);
}

export function slideIndexFromParam(value: number, total: number) {
  return clampSlideIndex(value - 1, total);
}

export function moveSlideIndex(current: number, direction: -1 | 1, total: number) {
  return clampSlideIndex(current + direction, total);
}
