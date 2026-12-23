import './icon-button.css';
import type { ReactNode } from 'react';

import { Drop } from './Drop.tsx';

type IconButtonProps = {
  className?: string;
  size?: 'regular' | 'small';
  label: string;
  children: ReactNode;
  onClick?: () => void;
};

export const IconButton = ({
  className,
  size = 'regular',
  label,
  children,
  onClick,
}: IconButtonProps) => {
  return (
    <button
      className={[
        'icon-button',
        size === 'small' && 'icon-button--small',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
      type='button'
      aria-label={label}
      onClick={onClick}
    >
      <Drop className='icon-button__drop' />
      <span className='icon-button__icon' aria-hidden='true'>
        {children}
      </span>
    </button>
  );
};
