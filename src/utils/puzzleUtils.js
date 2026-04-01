/**
 * puzzleUtils.js
 * Pure functions — no React, no side effects. All fully testable.
 */

/** Generates solved state: [0, 1, 2, ..., n*n-1] */
export function createSolvedState(n) {
  return Array.from({ length: n * n }, (_, i) => i);
}

/** Counts inversions in the tile array (ignoring blank tile 0). */
function countInversions(tiles) {
  const flat = tiles.filter((t) => t !== 0);
  let inv = 0;
  for (let i = 0; i < flat.length; i++)
    for (let j = i + 1; j < flat.length; j++)
      if (flat[i] > flat[j]) inv++;
  return inv;
}

/**
 * Determines if a puzzle configuration is solvable.
 * - Odd grid (3x3, 5x5): solvable iff inversions are even.
 * - Even grid (4x4): solvable iff (blank row from bottom is odd) XOR (inversions are even).
 */
export function isSolvable(tiles, n) {
  const inv = countInversions(tiles);
  if (n % 2 === 1) return inv % 2 === 0;
  const blankRow = Math.floor(tiles.indexOf(0) / n);
  const rowFromBottom = n - blankRow;
  return rowFromBottom % 2 === 0 ? inv % 2 === 1 : inv % 2 === 0;
}

/** Checks if the current tile array matches the solved state. */
export function isSolved(tiles) {
  return tiles.every((t, i) => t === i);
}

/**
 * Fisher-Yates shuffle that guarantees:
 * 1. The result is solvable.
 * 2. The result is not already solved (avoids trivial start).
 */
export function shuffleTiles(n) {
  const tiles = createSolvedState(n);
  do {
    for (let i = tiles.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [tiles[i], tiles[j]] = [tiles[j], tiles[i]];
    }
  } while (!isSolvable(tiles, n) || isSolved(tiles));
  return tiles;
}

/** Returns the index of the blank tile (value 0). */
export function getBlankIndex(tiles) {
  return tiles.indexOf(0);
}

/**
 * Returns indices of tiles that are adjacent to the blank
 * and can legally slide into it.
 */
export function getMovableTiles(tiles, n) {
  const blank = getBlankIndex(tiles);
  const row = Math.floor(blank / n);
  const col = blank % n;
  const neighbors = [];
  if (row > 0) neighbors.push(blank - n); // tile above blank
  if (row < n - 1) neighbors.push(blank + n); // tile below blank
  if (col > 0) neighbors.push(blank - 1); // tile left of blank
  if (col < n - 1) neighbors.push(blank + 1); // tile right of blank
  return neighbors;
}

/**
 * Slides a tile into the blank. Returns new tiles array or null if invalid.
 */
export function moveTile(tiles, tileIndex, n) {
  if (!getMovableTiles(tiles, n).includes(tileIndex)) return null;
  const next = [...tiles];
  const blank = getBlankIndex(tiles);
  [next[blank], next[tileIndex]] = [next[tileIndex], next[blank]];
  return next;
}

/**
 * Returns the tile index that should move given an arrow key direction.
 * Arrow key moves the tile OPPOSITE to the arrow (tile slides into blank).
 * Returns null if no valid tile exists in that direction.
 */
export function getTileIndexForKey(tiles, n, key) {
  const blank = getBlankIndex(tiles);
  const row = Math.floor(blank / n);
  const col = blank % n;

  const directions = {
    ArrowUp: row < n - 1 ? blank + n : null,    // tile below slides up
    ArrowDown: row > 0 ? blank - n : null,       // tile above slides down
    ArrowLeft: col < n - 1 ? blank + 1 : null,  // tile right slides left
    ArrowRight: col > 0 ? blank - 1 : null,     // tile left slides right
  };

  return directions[key] ?? null;
}

/**
 * Calculates a score based on moves, time, and grid size.
 * Higher grid = higher base score. Fewer moves + less time = better score.
 * Minimum score is 0.
 */
export function getScore(moves, elapsed, n) {
  const baseScore = n * n * 1000;
  const movePenalty = moves * 10;
  const timePenalty = elapsed * 2;
  return Math.max(0, baseScore - movePenalty - timePenalty);
}
