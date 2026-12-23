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
        <TrackItem
          key={track.trackId}
          track={track}
          isActive={track.trackId === activeCardId}
          onTrackSelect={onTrackSelect}
        />
      ))}
    </ul>
  );
};
