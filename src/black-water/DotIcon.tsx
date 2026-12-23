import './dot-icon.css';
import type { CSSProperties } from 'react';

type DotIconProps = {
  rows: string[];
  motion?: 'morph' | 'spin';
};

const viewBoxSize = 5280;
const gridSize = 11;
const cellSize = viewBoxSize / gridSize;
const centerOffset = cellSize / 2;
const radius = 176.2;
const center = (gridSize - 1) / 2;

const getTurn = (x: number, y: number) => {
  const dx = x - center;
  const dy = y - center;

  const angle = Math.atan2(dx, -dy);
  const rawTurn = angle / (Math.PI * 2);

  return rawTurn < 0 ? rawTurn + 1 : rawTurn;
};

export const DotIcon = ({ rows, motion }: DotIconProps) => {
  return (
    <svg
      className={motion ? `dot-icon dot-icon--${motion}` : 'dot-icon'}
      viewBox={`0 0 ${viewBoxSize} ${viewBoxSize}`}
      aria-hidden='true'
    >
      {rows.map((row, y) => {
        const offset = (gridSize - row.length) / 2;

        return [...row].map((symbol, x) => {
          if (symbol === '.') return null;

          const column = x + offset;
          const turn = motion === 'spin' ? getTurn(column, y) : undefined;

          return (
            <circle
              className='dot-icon__dot'
              key={`${x}-${y}`}
              cx={centerOffset + cellSize * column}
              cy={centerOffset + cellSize * y}
              r={radius}
              fillOpacity={symbol === '#' ? 1 : Number(symbol) / 10}
              style={
                {
                  '--row': y,
                  '--turn': turn,
                } as CSSProperties
              }
            />
          );
        });
      })}
    </svg>
  );
};
