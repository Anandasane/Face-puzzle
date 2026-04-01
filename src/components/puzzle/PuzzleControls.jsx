import { useState } from 'react';
import { PUZZLE } from '../../utils/constants';
import { getScore } from '../../utils/puzzleUtils';

const formatTime = (s) =>
  `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;

export function PuzzleControls({ n, moves, elapsed, solved, imageUrl, onReset, onChangeSize }) {
  const [previewing, setPreviewing] = useState(false);

  const handlePreview = () => {
    setPreviewing(true);
    setTimeout(() => setPreviewing(false), PUZZLE.PREVIEW_DURATION_MS);
  };

  return (
    <div className="flex flex-col items-center gap-4 w-full max-w-sm">

      {/* Stats */}
      <div className="glass rounded-2xl px-6 py-4 flex gap-8 text-center w-full justify-center">
        <div>
          <p className="text-2xl font-black text-white tabular-nums">{moves}</p>
          <p className="text-xs text-gray-500 uppercase tracking-widest mt-0.5">Moves</p>
        </div>
        <div className="w-px bg-white/10" />
        <div>
          <p className="text-2xl font-black text-white tabular-nums">{formatTime(elapsed)}</p>
          <p className="text-xs text-gray-500 uppercase tracking-widest mt-0.5">Time</p>
        </div>
        {solved && (
          <>
            <div className="w-px bg-white/10" />
            <div>
              <p className="text-2xl font-black text-yellow-400 tabular-nums">
                {getScore(moves, elapsed, n).toLocaleString()}
              </p>
              <p className="text-xs text-gray-500 uppercase tracking-widest mt-0.5">Score</p>
            </div>
          </>
        )}
      </div>

      {/* Difficulty */}
      <div className="flex gap-2">
        {PUZZLE.SIZES.map((size) => (
          <button
            key={size}
            onClick={() => onChangeSize(size)}
            className={`px-5 py-2 rounded-xl text-sm font-semibold transition-all duration-200
              ${n === size
                ? 'bg-indigo-600 text-white glow-indigo scale-105'
                : 'glass text-gray-400 hover:text-white hover:bg-white/10 border border-white/10'
              }`}
          >
            {size}×{size}
          </button>
        ))}
      </div>

      {/* Action buttons */}
      <div className="flex gap-3 w-full">
        <button onClick={onReset} className="btn-ghost flex-1 text-sm py-2.5">
          🔀 Shuffle
        </button>
        <button
          onClick={handlePreview}
          disabled={previewing}
          className="btn-ghost flex-1 text-sm py-2.5 disabled:opacity-40"
        >
          {previewing ? '👁 Viewing...' : '👁 Preview'}
        </button>
      </div>

      {/* Preview overlay */}
      {previewing && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center"
          style={{ background: 'rgba(0,0,0,0.75)', backdropFilter: 'blur(8px)' }}
        >
          <div className="flex flex-col items-center gap-4 animate-fade-in">
            <p className="text-gray-400 text-xs uppercase tracking-widest">Target image</p>
            <div className="relative">
              <div className="absolute -inset-1 rounded-2xl bg-indigo-500/30 blur-md" />
              <img
                src={imageUrl}
                alt="Solved puzzle"
                className="relative w-64 h-64 rounded-2xl object-cover ring-1 ring-white/20"
              />
            </div>
          </div>
        </div>
      )}

      {/* Win banner */}
      {solved && (
        <div
          className="w-full rounded-2xl px-4 py-4 text-center animate-fade-in glow-green"
          style={{ background: 'linear-gradient(135deg, rgba(34,197,94,0.2), rgba(16,185,129,0.15))', border: '1px solid rgba(34,197,94,0.3)' }}
        >
          <p className="text-2xl mb-1">🎉</p>
          <p className="text-green-300 font-bold">Puzzle Solved!</p>
          <p className="text-green-500 text-xs mt-1">{moves} moves · {formatTime(elapsed)}</p>
        </div>
      )}

      {/* Hint */}
      {!solved && (
        <p className="text-xs text-gray-700 text-center tracking-wide">
          Click a tile · or use ← → ↑ ↓ keys
        </p>
      )}
    </div>
  );
}
