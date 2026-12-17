import type { ITunesTrack } from './types.ts';

export const lookupTracks = async (
  trackIds: number[],
): Promise<ITunesTrack[]> => {
  const params = new URLSearchParams({ id: trackIds.join(',') });

  const response = await fetch(`https://itunes.apple.com/lookup?${params}`);

  if (!response.ok) {
    throw new Error(`iTunes track lookup failed (HTTP ${response.status})`);
  }

  const data = await response.json();

  return data.results;
};
