import { useEffect, useRef, useState } from 'react';

import type { LocalTrack } from './types.ts';

import { createLocalTrack, readTrackMetadata } from './local-tracks.ts';

export const useLocalTracks = () => {
  const [localTracks, setLocalTracks] = useState<LocalTrack[]>([]);
  const reader = useRef<AbortController | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    reader.current = controller;
    return () => controller.abort();
  }, []);

  const loadMetadata = async (tracks: LocalTrack[], signal: AbortSignal) => {
    // Read one file at a time so a large selection doesn't decode all covers at once.
    for (const track of tracks) {
      if (signal.aborted) return;

      try {
        const updated = await readTrackMetadata(track, signal);
        if (signal.aborted) return;

        setLocalTracks(previous =>
          previous.map(item =>
            item.trackId === track.trackId ? updated : item,
          ),
        );
      } catch {
        // A missing or unreadable tag must not prevent playback or skip the next file.
      }
    }
  };

  const addFiles = (files: File[]) => {
    const added = files.map(createLocalTrack);
    setLocalTracks(previous => [...previous, ...added]);

    if (reader.current) void loadMetadata(added, reader.current.signal);
    return added[0];
  };

  return { localTracks, addFiles };
};
