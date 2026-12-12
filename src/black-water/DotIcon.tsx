import './dot-icon.css';

import type { CSSProperties } from 'react';

type DotIconProps = {
  rows: string[];
  motion?: 'morph';
};

const viewBoxSize = 5280;
const gridSize = 11;
const cellSize = viewBoxSize / gridSize;
const centerOffset = cellSize / 2;
const radius = 176.2;

export const DotIcon = ({ rows, motion }: DotIconProps) => {
  return (
    <svg
      className={motion ? `dot-icon dot-icon--${motion}` : 'dot-icon'}
      viewBox={`0 0 ${viewBoxSize} ${viewBoxSize}`}
      aria-hidden='true'
    >
      {rows.map((row, y) => {
        return [...row].map((symbol, x) => {
          if (symbol === '.') return null;

          return (
            <circle
              className='dot-icon__dot'
              key={`${x}-${y}`}
              cx={centerOffset + cellSize * x}
              cy={centerOffset + cellSize * y}
              r={radius}
              fillOpacity={symbol === '#' ? 1 : Number(symbol) / 10}
              style={{ '--row': y } as CSSProperties}
            />
          );
        });
      })}
    </svg>
  );
};
