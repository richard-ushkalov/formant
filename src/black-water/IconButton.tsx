import './icon-button.css';
import type { ReactNode } from 'react';

import { Drop } from './Drop.tsx';

type IconButtonProps = {
  className?: string;
  label: string;
  children: ReactNode;
};

export const IconButton = ({ className, label, children }: IconButtonProps) => {
  return (
    <button
      className={className ? `icon-button ${className}` : 'icon-button'}
      type='button'
      aria-label={label}
    >
      <Drop className='icon-button__drop' />
      <span className='icon-button__icon' aria-hidden='true'>
        {children}
      </span>
    </button>
  );
};
