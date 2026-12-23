import type { LocalTrack } from './types.ts';

export const createLocalTrack = (file: File): LocalTrack => ({
  trackId: crypto.randomUUID(),
  file,
  trackName: file.name.replace(/\.[^.]+$/, '').trim() || file.name,
  artistName: 'Unknown',
});

export const readTrackMetadata = async (
  track: LocalTrack,
  signal: AbortSignal,
): Promise<LocalTrack> => {
  const { parseBlob, selectCover } = await import('music-metadata');
  const { common } = await parseBlob(track.file, {
    signal,
    // Keep slashes in artist names such as AC/DC.
    id3v23Separator: '',
  });
  const cover = selectCover(common.picture);

  return {
    ...track,
    trackName: common.title?.trim() || track.trackName,
    artistName:
      common.getArtist()?.trim() ||
      common.albumArtist?.trim() ||
      track.artistName,
    artwork: cover?.data.length
      ? new Blob([cover.data.slice()], { type: cover.format })
      : undefined,
  };
};
