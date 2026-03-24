export function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max);
}

export function snapToGrid(value, gridSize) {
  return Math.round(value / gridSize) * gridSize;
}
