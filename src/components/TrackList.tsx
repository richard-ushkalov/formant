import './track-list.css';
import type { Track } from '../types.ts';

import { TrackItem } from './TrackItem.tsx';

type TrackListProps = {
  tracks: Track[];
  activeCardId?: Track['trackId'];
  onTrackSelect: (track: Track) => void;
};

export const TrackList = ({
  tracks,
  activeCardId,
  onTrackSelect,
}: TrackListProps) => {
  return (
    <ul className='track-list'>
      {tracks.map(track => (
        <li
          className='track-list__row'
          key={track.trackId}
          inert={track.trackId === activeCardId}
        >
          <TrackItem track={track} onTrackSelect={onTrackSelect} />
        </li>
      ))}
    </ul>
  );
};
