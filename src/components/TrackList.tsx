import './track-list.css';
import type { Track } from '../types.ts';

import { TrackItem } from './TrackItem.tsx';

type TrackListProps = {
  tracks: Track[];
};

export const TrackList = ({ tracks }: TrackListProps) => {
  return (
    <ul className='track-list'>
      {tracks.map(track => (
        <TrackItem key={track.trackId} track={track} />
      ))}
    </ul>
  );
};
