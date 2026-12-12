import './icon-button.css';

import type { ReactNode } from 'react';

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
      <span className='icon-button__drop' aria-hidden='true' />
      <span className='icon-button__icon' aria-hidden='true'>{children}</span>
    </button>
  );
};
