import { useEffect, useRef, useState } from 'react';

import type { Track, LocalTrack, ITunesTrack } from './types.ts';

import { lookupTracks } from './api.ts';
import { trackIds } from './data.ts';

import {
  DotIcon,
  EdgeBar,
  ring,
  StatusDrop,
  type Status,
} from './black-water/index.ts';

import { AddTracksButton } from './components/AddTracksButton.tsx';
import { NavigationBar } from './components/NavigationBar.tsx';
import { TrackList } from './components/TrackList.tsx';

export const App = () => {
  const [itunesTracks, setItunesTracks] = useState<ITunesTrack[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [showLoading, setShowLoading] = useState(false);
  const [localTracks, setLocalTracks] = useState<LocalTrack[]>([]);
  const audioRef = useRef<HTMLAudioElement>(null);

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

        setItunesTracks(found);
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
  const tracks: Track[] = [...itunesTracks, ...localTracks];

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

  const handleFilesSelected = (files: File[]) => {
    const added: LocalTrack[] = files.map(file => ({
      trackId: crypto.randomUUID(),
      file,
    }));

    setLocalTracks(previous => [...previous, ...added]);
  };

  const firstTrackFile = localTracks[0]?.file;

  useEffect(() => {
    const audio = audioRef.current;

    if (!firstTrackFile || !audio) return;

    const src = URL.createObjectURL(firstTrackFile);
    audio.src = src;

    return () => {
      URL.revokeObjectURL(src);
    };
  }, [firstTrackFile]);

  return (
    <div className='layout'>
      <EdgeBar edge='top'>
        <StatusDrop status={status} />
        <NavigationBar section='tracks' />
      </EdgeBar>

      <TrackList tracks={tracks} />

      <audio controls ref={audioRef} />

      <AddTracksButton onFilesSelected={handleFilesSelected} />
    </div>
  );
};
