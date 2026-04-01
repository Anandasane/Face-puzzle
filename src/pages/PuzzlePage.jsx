import { useState } from 'react';
import { usePuzzle } from '../hooks/usePuzzle';
import { useKeyboard } from '../hooks/useKeyboard';
import { PuzzleBoard } from '../components/puzzle/PuzzleBoard';
import { PuzzleControls } from '../components/puzzle/PuzzleControls';
import { PUZZLE } from '../utils/constants';

function PuzzleGame({ imageUrl, gridSize, onSizeChange, onRetake }) {
  const { tiles, moves, solved, elapsed, movableTiles, shakeIndex, move, reset } = usePuzzle(gridSize);
  useKeyboard(tiles, gridSize, move, !solved);

  return (
    <div className="flex flex-col items-center gap-6">
      <PuzzleBoard
        tiles={tiles}
        n={gridSize}
        imageUrl={imageUrl}
        movableTiles={movableTiles}
        shakeIndex={shakeIndex}
        onTileClick={move}
      />
      <PuzzleControls
        n={gridSize}
        moves={moves}
        elapsed={elapsed}
        solved={solved}
        imageUrl={imageUrl}
        onReset={reset}
        onChangeSize={onSizeChange}
      />
      <button
        onClick={onRetake}
        className="text-xs text-gray-600 hover:text-gray-400 transition-colors underline underline-offset-2"
      >
        Use a different photo
      </button>
    </div>
  );
}

export default function PuzzlePage({ imageUrl, onRetake }) {
  const [gridSize, setGridSize] = useState(PUZZLE.DEFAULT_SIZE);

  return (
    <div className="flex flex-col items-center gap-6 animate-fade-in">
      <PuzzleGame
        key={gridSize}
        imageUrl={imageUrl}
        gridSize={gridSize}
        onSizeChange={setGridSize}
        onRetake={onRetake}
      />
    </div>
  );
}
