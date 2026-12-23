import { useEffect, useState } from 'react';

import type { ITunesTrack, Track } from './types.ts';

import { lookupTracks } from './api.ts';
import { trackIds } from './data.ts';
import { useLocalTracks } from './useLocalTracks.ts';

type Catalog =
  | { state: 'loading' | 'failed'; tracks: [] }
  | { state: 'ready'; tracks: ITunesTrack[] };

export type CatalogState = Catalog['state'];

export const useTrackLibrary = () => {
  const [catalog, setCatalog] = useState<Catalog>({
    state: 'loading',
    tracks: [],
  });
  const { localTracks, addFiles } = useLocalTracks();

  useEffect(() => {
    const controller = new AbortController();

    const load = async () => {
      try {
        const tracks = await lookupTracks(trackIds, controller.signal);
        if (!controller.signal.aborted) setCatalog({ state: 'ready', tracks });
      } catch {
        if (!controller.signal.aborted) {
          setCatalog({ state: 'failed', tracks: [] });
        }
      }
    };

    void load();
    return () => controller.abort();
  }, []);

  const tracks: Track[] = [...catalog.tracks, ...localTracks];
  const empty = catalog.state !== 'loading' && tracks.length === 0;
  return { tracks, localTracks, addFiles, empty, catalogState: catalog.state };
};
