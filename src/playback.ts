import type { LocalTrack, Track } from './types.ts';

type PlaybackAction =
  | { type: 'unavailable' | 'pause' | 'resume' }
  | { type: 'switch'; track: LocalTrack };

const normalize = (text: string) => text.normalize().trim().toLowerCase();

export const getQueueTracks = (queue: LocalTrack[], currentId?: string) => {
  const index =
    currentId === undefined
      ? 0
      : queue.findIndex(track => track.trackId === currentId);

  return {
    currentTrack: index < 0 ? undefined : queue[index],
    nextTrack: index < 0 ? undefined : queue[index + 1],
  };
};

const resolveLocalTrack = (track: Track, files: LocalTrack[]) => {
  if ('file' in track) return track;

  const title = normalize(track.trackName);
  const artist = normalize(track.artistName);
  return files.find(
    file =>
      normalize(file.trackName) === title &&
      normalize(file.artistName) === artist,
  );
};

export const getPlaybackAction = (
  requested: Track,
  files: LocalTrack[],
  current: LocalTrack | undefined,
  paused: boolean,
): PlaybackAction => {
  const target = resolveLocalTrack(requested, files);
  if (!target) return { type: 'unavailable' };
  if (target.trackId !== current?.trackId)
    return { type: 'switch', track: target };
  return { type: paused ? 'resume' : 'pause' };
};
