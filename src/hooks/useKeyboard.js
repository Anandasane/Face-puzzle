import { useEffect } from 'react';
import { getTileIndexForKey } from '../utils/puzzleUtils';

const ARROW_KEYS = new Set(['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight']);

/**
 * Listens for arrow key presses and calls onMove with the
 * index of the tile that should slide into the blank.
 * Disabled when `active` is false (e.g. puzzle is solved).
 */
export function useKeyboard(tiles, n, onMove, active = true) {
  useEffect(() => {
    if (!active) return;

    const handleKeyDown = (e) => {
      if (!ARROW_KEYS.has(e.key)) return;
      e.preventDefault(); // stop page scroll
      const tileIndex = getTileIndexForKey(tiles, n, e.key);
      if (tileIndex !== null) onMove(tileIndex);
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [tiles, n, onMove, active]);
}
