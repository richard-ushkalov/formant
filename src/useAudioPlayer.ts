import { useEffect, useRef, useState } from 'react';

import type { LocalTrack, Track } from './types.ts';

import { getPlaybackAction, getQueueTracks } from './playback.ts';

export type PlaybackNotice = { kind: 'playback' | 'unavailable' };

export const useAudioPlayer = (localTracks: LocalTrack[]) => {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [currentId, setCurrentId] = useState<string>();
  const [activeCardId, setActiveCardId] = useState<Track['trackId']>();
  const [isPlaying, setIsPlaying] = useState(false);
  const [notice, setNotice] = useState<PlaybackNotice | null>(null);

  const { currentTrack, nextTrack } = getQueueTracks(localTracks, currentId);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    return () => {
      audio.pause();
      if (audio.src) URL.revokeObjectURL(audio.src);
      audio.removeAttribute('src');
    };
  }, []);

  const reportFailure = () => {
    setIsPlaying(false);
    setActiveCardId(undefined);
    setNotice({ kind: 'playback' });
  };

  const selectTrack = async (track: Track) => {
    const audio = audioRef.current;
    if (!audio) return;

    const action = getPlaybackAction(
      track,
      localTracks,
      audio.src && !audio.error ? currentTrack : undefined,
      audio.paused,
    );
    if (action.type === 'unavailable') {
      setNotice({ kind: 'unavailable' });
      return;
    }

    if (action.type === 'pause') {
      audio.pause();
      return;
    }

    if (action.type === 'switch') {
      const previous = audio.src;
      audio.src = URL.createObjectURL(action.track.file);
      if (previous) URL.revokeObjectURL(previous);
      setCurrentId(action.track.trackId);
    }

    const requestedSrc = audio.src;
    try {
      await audio.play();
      if (audio.src !== requestedSrc || audio.ended) return;
      if (action.type === 'switch' || activeCardId === undefined) {
        setActiveCardId(track.trackId);
      }
    } catch (error) {
      if (audio.src !== requestedSrc) return;
      if (error instanceof DOMException && error.name === 'AbortError') return;
      reportFailure();
    }
  };

  const playNext = nextTrack ? () => selectTrack(nextTrack) : undefined;

  const audioProps = {
    ref: audioRef,
    onPlaying: () => {
      setIsPlaying(true);
      setNotice(null);
    },
    onPause: () => setIsPlaying(false),
    onEnded: () => {
      if (!audioRef.current?.ended) return;
      setIsPlaying(false);
      if (playNext) void playNext();
      else setActiveCardId(undefined);
    },
    onEmptied: () => setIsPlaying(false),
    onError: () => {
      const error = audioRef.current?.error;
      if (error && error.code !== MediaError.MEDIA_ERR_ABORTED) {
        reportFailure();
      }
    },
  };
  return {
    currentTrack,
    activeCardId,
    isPlaying,
    selectTrack,
    playNext,
    audioProps,
    notice,
  };
};
