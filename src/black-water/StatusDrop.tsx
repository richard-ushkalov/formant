import './status-drop.css';
import { useState } from 'react';

import type { ReactNode } from 'react';

import { Drop } from './Drop.tsx';
import { ProgressiveBlur } from './ProgressiveBlur.tsx';

export type Status = {
  message: string;
  icon?: ReactNode;
};

type StatusDropProps = {
  status: Status | null;
};

export const StatusDrop = ({ status }: StatusDropProps) => {
  const [lastStatus, setLastStatus] = useState(status);

  if (status !== null && status !== lastStatus) {
    setLastStatus(status);
  }

  const isVisible = status !== null;

  return (
    <div className='status-drop' role='status' data-visible={isVisible}>
      <Drop className='status-drop__drop' />
      <span className='status-drop__content' aria-hidden={!isVisible}>
        {lastStatus?.icon}
        <span>{lastStatus?.message}</span>
      </span>
      <ProgressiveBlur
        className='status-drop__blur status-drop__blur--left'
        direction='right'
      />
      <ProgressiveBlur
        className='status-drop__blur status-drop__blur--right'
        direction='left'
      />
    </div>
  );
};
