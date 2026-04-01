import { PUZZLE } from '../../utils/constants';

const { TILE_SIZE, GAP } = PUZZLE;

export function PuzzleBoard({ tiles, n, imageUrl, movableTiles, onTileClick, shakeIndex }) {
  const boardSize = TILE_SIZE * n + GAP * (n - 1);

  return (
    <div
      className="relative rounded-2xl overflow-hidden ring-1 ring-white/10 shadow-2xl"
      style={{
        width: boardSize,
        height: boardSize,
        background: '#080b14',
        boxShadow: '0 0 40px rgba(99,102,241,0.15), 0 25px 50px rgba(0,0,0,0.6)',
      }}
    >
      {tiles.map((tileValue, index) => {
        if (tileValue === 0) return null;

        const col = index % n;
        const row = Math.floor(index / n);
        const x = col * (TILE_SIZE + GAP);
        const y = row * (TILE_SIZE + GAP);

        const srcCol = tileValue % n;
        const srcRow = Math.floor(tileValue / n);
        const bgX = -(srcCol * TILE_SIZE);
        const bgY = -(srcRow * TILE_SIZE);

        const isMovable = movableTiles.includes(index);
        const isShaking = shakeIndex === index;

        return (
          <div
            key={tileValue}
            onClick={() => onTileClick(index)}
            className={`absolute select-none rounded-sm
              ${isMovable ? 'cursor-pointer' : 'cursor-default'}
              ${isShaking ? 'animate-shake' : ''}
            `}
            style={{
              width: TILE_SIZE,
              height: TILE_SIZE,
              transform: `translate(${x}px, ${y}px)`,
              transition: 'transform 150ms cubic-bezier(0.25, 0.46, 0.45, 0.94)',
              backgroundImage: `url(${imageUrl})`,
              backgroundSize: `${TILE_SIZE * n}px ${TILE_SIZE * n}px`,
              backgroundPosition: `${bgX}px ${bgY}px`,
              boxShadow: isMovable
                ? 'inset 0 0 0 2px rgba(99,102,241,0.7)'
                : 'inset 0 0 0 1px rgba(255,255,255,0.05)',
            }}
          />
        );
      })}
    </div>
  );
}
