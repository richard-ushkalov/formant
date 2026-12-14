import { useEffect, useState } from 'react';

import type { Track } from './types.ts';

import { lookupTracks } from './api.ts';
import { trackIds } from './data.ts';

import { EdgeBar } from './black-water/index.ts';

import { NavigationBar } from './components/NavigationBar.tsx';
import { TrackList } from './components/TrackList.tsx';

export const App = () => {
  const [tracks, setTracks] = useState<Track[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let ignore = false;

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
        if (!ignore) {
          setIsLoading(false);
        }
      }
    };

    load();

    return () => {
      ignore = true;
    };
  }, []);

  let status = null;
  if (isLoading) {
    status = 'Loading';
  } else if (error !== null) {
    status = "Couldn't load tracks";
  } else if (tracks.length === 0) {
    status = 'No tracks found';
  }

  return (
    <div className='layout'>
      <EdgeBar edge='top'>
        <NavigationBar section='tracks' />
      </EdgeBar>

      {status !== null && <p>{status}</p>}

      <TrackList tracks={tracks} />
    </div>
  );
};
