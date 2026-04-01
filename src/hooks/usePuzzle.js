import { useState, useCallback, useEffect, useRef } from 'react';
import confetti from 'canvas-confetti';
import { shuffleTiles, moveTile, isSolved, getMovableTiles } from '../utils/puzzleUtils';

export function usePuzzle(n = 3) {
  const [tiles, setTiles] = useState(() => shuffleTiles(n));
  const [moves, setMoves] = useState(0);
  const [solved, setSolved] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const [shakeIndex, setShakeIndex] = useState(null);
  const timerRef = useRef(null);

  useEffect(() => {
    if (solved) {
      clearInterval(timerRef.current);
      return;
    }
    timerRef.current = setInterval(() => setElapsed((s) => s + 1), 1000);
    return () => clearInterval(timerRef.current);
  }, [solved]);

  const move = useCallback(
    (tileIndex) => {
      setTiles((prev) => {
        const next = moveTile(prev, tileIndex, n);
        if (!next) {
          // Invalid move — flash the tile red
          setShakeIndex(tileIndex);
          setTimeout(() => setShakeIndex(null), 350);
          return prev;
        }
        if (isSolved(next)) {
          setSolved(true);
          confetti({ particleCount: 120, spread: 80, origin: { y: 0.6 } });
        }
        setMoves((m) => m + 1);
        return next;
      });
    },
    [n]
  );

  const reset = useCallback(() => {
    clearInterval(timerRef.current);
    setTiles(shuffleTiles(n));
    setMoves(0);
    setSolved(false);
    setElapsed(0);
    setShakeIndex(null);
  }, [n]);

  const movableTiles = getMovableTiles(tiles, n);

  return { tiles, moves, solved, elapsed, movableTiles, shakeIndex, move, reset };
}
