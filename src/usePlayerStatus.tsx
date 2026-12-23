import { useEffect, useRef, useState } from 'react';

import type { PlaybackNotice } from './useAudioPlayer.ts';
import type { CatalogState } from './useTrackLibrary.ts';

import { DotIcon, ring, type Status } from './black-water/index.ts';

const loadingDelay = 400;
const minimumDuration = 1500;
const noticeDuration = 4000;

const messages = {
  loading: { message: 'Loading', icon: <DotIcon rows={ring} motion='spin' /> },
  lookup: { message: "Couldn't load tracks" },
  playback: { message: "Couldn't play track" },
  unavailable: { message: 'Add a local copy to play' },
  empty: { message: 'No tracks found' },
};

const getCatalogStatus = (state: CatalogState, empty: boolean) => {
  if (state === 'loading') return 'loading';
  if (!empty) return null;
  return state === 'failed' ? 'lookup' : 'empty';
};

export const usePlayerStatus = (
  state: CatalogState,
  empty: boolean,
  notice: PlaybackNotice | null,
) => {
  const [status, setStatus] = useState<Status | null>(null);
  const visibleUntil = useRef(0);
  const requested = notice ?? getCatalogStatus(state, empty);

  useEffect(() => {
    const kind = typeof requested === 'string' ? requested : requested?.kind;
    const delay = Math.max(
      kind === 'loading' ? loadingDelay : 0,
      visibleUntil.current - performance.now(),
    );

    let hideTimer: number | undefined;
    const showTimer = window.setTimeout(() => {
      setStatus(kind ? messages[kind] : null);
      visibleUntil.current = kind ? performance.now() + minimumDuration : 0;
      if (kind && kind !== 'loading') {
        hideTimer = window.setTimeout(() => setStatus(null), noticeDuration);
      }
    }, delay);

    return () => {
      window.clearTimeout(showTimer);
      window.clearTimeout(hideTimer);
    };
  }, [requested]);

  return status;
};
