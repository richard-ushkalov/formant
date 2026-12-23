import { useEffect, useRef, useState } from 'react';

import type { LocalTrack, Track } from './types.ts';

import { getPlaybackAction } from './playback.ts';

export type PlaybackNotice = { kind: 'playback' | 'unavailable' };

export const useAudioPlayer = (localTracks: LocalTrack[]) => {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [currentId, setCurrentId] = useState<string | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [notice, setNotice] = useState<PlaybackNotice | null>(null);

  const first = localTracks[0];
  const currentTrack =
    localTracks.find(track => track.trackId === currentId) ?? first;

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio || !first || audio.src) return;
    audio.src = URL.createObjectURL(first.file);
  }, [first]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    return () => {
      audio.pause();
      if (audio.src) URL.revokeObjectURL(audio.src);
      audio.removeAttribute('src');
    };
  }, []);

  const selectTrack = async (track: Track) => {
    const audio = audioRef.current;
    if (!audio) return;

    const action = getPlaybackAction(
      track,
      localTracks,
      audio.src ? currentTrack : undefined,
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
    } catch (error) {
      if (audio.src !== requestedSrc) return;
      if (error instanceof DOMException && error.name === 'AbortError') return;
      setNotice({ kind: 'playback' });
    }
  };

  const audioProps = {
    ref: audioRef,
    onPlaying: () => {
      setIsPlaying(true);
      setNotice(null);
    },
    onPause: () => setIsPlaying(false),
    onEnded: () => setIsPlaying(false),
    onEmptied: () => setIsPlaying(false),
    onError: () => {
      const error = audioRef.current?.error;
      if (error && error.code !== MediaError.MEDIA_ERR_ABORTED) {
        setIsPlaying(false);
        setNotice({ kind: 'playback' });
      }
    },
  };
  return { currentTrack, isPlaying, selectTrack, audioProps, notice };
};
