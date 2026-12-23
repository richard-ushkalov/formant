import type { ITunesTrack } from './types.ts';

export const lookupTracks = async (
  trackIds: number[],
  signal: AbortSignal,
): Promise<ITunesTrack[]> => {
  const params = new URLSearchParams({ id: trackIds.join(',') });

  const response = await fetch(`https://itunes.apple.com/lookup?${params}`, {
    signal,
  });

  if (!response.ok) {
    throw new Error(`iTunes track lookup failed (HTTP ${response.status})`);
  }

  const data = await response.json();

  if (!Array.isArray(data.results)) throw new Error('Invalid iTunes response');
  return data.results;
};
