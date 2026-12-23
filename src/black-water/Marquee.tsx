import './marquee.css';
import { useEffect, useRef, useState } from 'react';

import type { ReactNode } from 'react';

import { useReducedMotion } from './useReducedMotion.ts';

import { ProgressiveBlur } from './ProgressiveBlur.tsx';

type MarqueeProps = {
  label: string;
  children: ReactNode;
};

const travelDuration = 5000;
const restDuration = 1000;
const pixelsPerSecond = 40;

export const Marquee = ({ label, children }: MarqueeProps) => {
  const railRef = useRef<HTMLSpanElement>(null);
  const textRef = useRef<HTMLSpanElement>(null);
  const [paused, setPaused] = useState(false);
  const reduced = useReducedMotion();

  useEffect(() => {
    const rail = railRef.current;
    const text = textRef.current;
    if (!rail || !text || reduced) return;

    let duration = 0;
    const observer = new ResizeObserver(([entry]) => {
      const width = entry.borderBoxSize[0].inlineSize;
      const [slide] = rail.getAnimations();
      const elapsed = Number(slide?.currentTime);
      if (slide && duration > 0 && elapsed >= duration) {
        slide.currentTime = elapsed % duration;
      }

      duration = (width / pixelsPerSecond) * 1000;
      rail.style.setProperty('--marquee-shift', `-${width}px`);
      rail.style.setProperty('--marquee-duration', `${duration}ms`);
    });
    observer.observe(text, { box: 'border-box' });
    return () => observer.disconnect();
  }, [reduced]);

  useEffect(() => {
    if (reduced && railRef.current) railRef.current.scrollLeft = 0;
  }, [label, reduced]);

  useEffect(() => {
    const rail = railRef.current;
    if (!rail || reduced || paused) return;

    let timer: number;
    const run = () => {
      rail.dataset.resting = 'false';
      timer = window.setTimeout(() => {
        rail.dataset.resting = 'true';
        timer = window.setTimeout(run, restDuration);
      }, travelDuration);
    };

    run();
    return () => window.clearTimeout(timer);
  }, [label, paused, reduced]);

  return (
    <div className='marquee'>
      {!reduced && (
        <button
          className='marquee__toggle'
          type='button'
          aria-label={paused ? 'Resume scrolling' : 'Pause scrolling'}
          title={paused ? 'Resume scrolling' : 'Pause scrolling'}
          onClick={() => setPaused(previous => !previous)}
        />
      )}
      <span
        className='marquee__rail'
        ref={railRef}
        data-paused={paused}
        role='group'
        aria-label={label}
        tabIndex={reduced ? 0 : undefined}
      >
        <span className='marquee__text' ref={textRef} aria-hidden='true'>
          {children}
        </span>
        {!reduced && (
          <span className='marquee__text' aria-hidden='true'>
            {children}
          </span>
        )}
      </span>
      {!reduced && (
        <>
          <ProgressiveBlur
            className='marquee__blur marquee__blur--left'
            direction='right'
          />
          <ProgressiveBlur
            className='marquee__blur marquee__blur--right'
            direction='left'
          />
        </>
      )}
    </div>
  );
};
