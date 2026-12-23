import './rolling-text.css';
import { useLayoutEffect, useRef, useState } from 'react';

import { getRollingCells } from './rolling-text.ts';
import { useReducedMotion } from './useReducedMotion.ts';

type RollingTextProps = {
  text: string;
};

const measureCells = (reel: HTMLSpanElement) => {
  const cells = reel.querySelectorAll<HTMLElement>('.rolling-text__cell');
  const sizes = Array.from(cells, cell => {
    const [outgoing, incoming] = cell.children;
    return {
      cell,
      from: outgoing.getBoundingClientRect().width,
      to: incoming.getBoundingClientRect().width,
    };
  });

  for (const { cell, from, to } of sizes) {
    cell.style.setProperty('--from-width', `${from}px`);
    cell.style.setProperty('--to-width', `${to}px`);
  }
};

export const RollingText = ({ text }: RollingTextProps) => {
  const reduced = useReducedMotion();
  const reelRef = useRef<HTMLSpanElement>(null);
  const [frame, setFrame] = useState({ previous: text, current: text });

  if (frame.current !== text || (reduced && frame.previous !== text)) {
    setFrame({ previous: reduced ? text : frame.current, current: text });
  }

  const rolling = !reduced && frame.previous !== text;

  useLayoutEffect(() => {
    const reel = reelRef.current;
    if (!reel) return;

    const measure = () => measureCells(reel);
    measure();
    document.fonts.addEventListener('loadingdone', measure);
    return () => document.fonts.removeEventListener('loadingdone', measure);
  }, [frame]);

  return (
    <span className='rolling-text'>
      {rolling && (
        <span
          className='rolling-text__reel'
          key={text}
          ref={reelRef}
          aria-hidden='true'
          onAnimationEnd={() => setFrame({ previous: text, current: text })}
        >
          {getRollingCells(frame.previous, text).map(({ from, to }, index) =>
            from === to ? (
              <span key={index}>{from}</span>
            ) : (
              <span className='rolling-text__cell' key={index}>
                <span className='rolling-text__out'>{from}</span>
                <span className='rolling-text__in'>{to}</span>
              </span>
            ),
          )}
        </span>
      )}
      <span className={rolling ? 'rolling-text__accessible' : undefined}>
        {text}
      </span>
    </span>
  );
};
