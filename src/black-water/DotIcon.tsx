import './dot-icon.css';

type DotIconProps = {
  rows: string[];
};

const viewBoxSize = 5280;
const gridSize = 11;
const cellSize = viewBoxSize / gridSize;
const centerOffset = cellSize / 2;
const radius = 176.2;

export const DotIcon = ({ rows }: DotIconProps) => {
  return (
    <svg
      className='dot-icon'
      viewBox={`0 0 ${viewBoxSize} ${viewBoxSize}`}
      aria-hidden='true'
    >
      {rows.map((row, y) => {
        return [...row].map((symbol, x) => {
          if (symbol === '.') return null;

          return (
            <circle
              key={`${x}-${y}`}
              cx={centerOffset + cellSize * x}
              cy={centerOffset + cellSize * y}
              r={radius}
              fillOpacity={symbol === '#' ? 1 : Number(symbol) / 10}
            />
          )
        });
      })}
    </svg>
  );
};
