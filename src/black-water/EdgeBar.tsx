import './edge-bar.css';

import type { ReactNode } from 'react';
import { ProgressiveBlur } from './ProgressiveBlur.tsx';

type EdgeBarProps = {
  edge: 'top' | 'bottom';
  children: ReactNode;
};

export const EdgeBar = ({ edge, children }: EdgeBarProps) => {
  return (
    <div className={`edge-bar edge-bar--${edge}`}>
      <ProgressiveBlur
        className='edge-bar__blur'
        direction={edge === 'top' ? 'bottom' : 'top'}
      />
      {children}
    </div>
  );
};
