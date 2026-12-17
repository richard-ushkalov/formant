import { useEffect, useState } from 'react';

import type { Track } from './types.ts';

import { lookupTracks } from './api.ts';
import { trackIds } from './data.ts';

import {
  DotIcon,
  EdgeBar,
  ring,
  StatusDrop,
  type Status,
} from './black-water/index.ts';

import { NavigationBar } from './components/NavigationBar.tsx';
import { TrackList } from './components/TrackList.tsx';

export const App = () => {
  const [tracks, setTracks] = useState<Track[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [showLoading, setShowLoading] = useState(false);

  useEffect(() => {
    let ignore = false;
    const timerId = setTimeout(() => {
      setShowLoading(true);
    }, 400);

    const load = async () => {
      try {
        const found = await lookupTracks(trackIds);

        if (ignore) {
          return;
        }

        setTracks(found);
      } catch (err) {
        if (ignore) {
          return;
        }

        setError(err instanceof Error ? err.message : String(err));
      } finally {
        window.clearTimeout(timerId);

        if (!ignore) {
          setIsLoading(false);
          setShowLoading(false);
        }
      }
    };

    load();

    return () => {
      ignore = true;
      window.clearTimeout(timerId);
    };
  }, []);

  let status: Status | null = null;

  if (showLoading) {
    status = {
      message: 'Loading',
      icon: <DotIcon rows={ring} motion='spin' />,
    };
  } else if (error !== null) {
    status = { message: "Couldn't load tracks" };
  } else if (!isLoading && tracks.length === 0) {
    status = { message: 'No tracks found' };
  }

  return (
    <div className='layout'>
      <EdgeBar edge='top'>
        <StatusDrop status={status} />
        <NavigationBar section='tracks' />
      </EdgeBar>

      <TrackList tracks={tracks} />
    </div>
  );
};
