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

const setAudioSource = (audio: HTMLAudioElement, file: File) => {
  const previousSource = audio.src;
  if (previousSource.length !== 0) {
    URL.revokeObjectURL(previousSource);
  }

  const nextUrl = URL.createObjectURL(file);
  audio.src = nextUrl;
};

export const App = () => {
  const [itunesTracks, setItunesTracks] = useState<ITunesTrack[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [lookupError, setLookupError] = useState<string | null>(null);
  const [showLoading, setShowLoading] = useState(false);
  const [localTracks, setLocalTracks] = useState<LocalTrack[]>([]);
  const [currentTrackId, setCurrentTrackId] = useState<string | null>(null);
  const [playbackFailed, setPlaybackFailed] = useState(false);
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

        setLookupError(err instanceof Error ? err.message : String(err));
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

  if (playbackFailed) {
    status = { message: "Couldn't play track" };
  } else if (showLoading) {
    status = {
      message: 'Loading',
      icon: <DotIcon rows={ring} motion='spin' />,
    };
  } else if (lookupError !== null) {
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

    const audio = audioRef.current;
    if (!audio) return;

    if (!audio.src && added[0]) {
      setAudioSource(audio, added[0].file);
      setCurrentTrackId(added[0].trackId);
    }
  };

  const handleCurrentSelect = async (trackId: string) => {
    const audio = audioRef.current;
    if (!audio) return;

    const targetTrack = localTracks.find(track => track.trackId === trackId);
    if (!targetTrack?.file) return;

    const isSameTrack = currentTrackId === trackId;

    if (isSameTrack && !audio.paused) {
      audio.pause();

      return;
    }

    if (!isSameTrack) {
      setAudioSource(audio, targetTrack.file);
      setCurrentTrackId(trackId);
    }

    const requestedSrc = audio.src;

    setPlaybackFailed(false);

    try {
      await audio.play();
    } catch (err) {
      if (requestedSrc !== audio.src) {
        return;
      } else if (err instanceof DOMException && err.name === 'AbortError') {
        return;
      }

      setPlaybackFailed(true);
    }
  };

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    return () => {
      audio.pause();

      const src = audio.src;
      if (src) {
        URL.revokeObjectURL(src);
      }
    };
  }, []);

  return (
    <div className='layout'>
      <EdgeBar edge='top'>
        <StatusDrop status={status} />
        <NavigationBar section='tracks' />
      </EdgeBar>

      <TrackList tracks={tracks} onTrackSelect={handleCurrentSelect} />

      <audio controls ref={audioRef} />

      <AddTracksButton onFilesSelected={handleFilesSelected} />
    </div>
  );
};
