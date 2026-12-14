import './progressive-blur.css';

type ProgressiveBlurProps = {
  className?: string;
  direction: 'top' | 'bottom' | 'left' | 'right';
};

const layers = [1, 2, 4, 8];
const step = 100 / layers.length;

export const ProgressiveBlur = ({
  className,
  direction,
}: ProgressiveBlurProps) => {
  return (
    <div
      className={
        className ? `progressive-blur ${className}` : 'progressive-blur'
      }
      aria-hidden='true'
    >
      {layers.map((blur, index) => {
        const start = 100 - step * (index + 1);
        const end = 100 - step * index;

        const filter = `blur(${blur}px)`;
        const mask = `linear-gradient(to ${direction}, black ${start}%, transparent ${end}%)`;

        return (
          <span
            key={blur}
            className='progressive-blur__layer'
            style={{
              WebkitBackdropFilter: filter,
              backdropFilter: filter,
              WebkitMaskImage: mask,
              maskImage: mask,
            }}
          />
        );
      })}
    </div>
  );
};
