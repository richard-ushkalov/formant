import './track-item.css';
import type { Track } from '../types.ts';

import { DotIcon, IconButton, more } from '../black-water/index.ts';

import { TrackImage } from './TrackImage.tsx';

type TrackItemProps = {
  track: Track;
  onTrackSelect: (track: Track) => void;
};

export const TrackItem = ({ track, onTrackSelect }: TrackItemProps) => {
  return (
    <div className='track-item'>
      <button
        type='button'
        className='track-item__select'
        aria-label={`Play or pause ${track.trackName} by ${track.artistName}`}
        onClick={() => onTrackSelect(track)}
      />
      <div className='track-item__info'>
        <p className='track-item__title'>{track.trackName}</p>
        <p className='track-item__artist'>{track.artistName}</p>
      </div>
      <div className='track-item__artwork'>
        <div className='track-item__cover'>
          <TrackImage track={track} />
        </div>
        <IconButton
          className='track-item__more'
          size='small'
          label={`More options for ${track.trackName}`}
        >
          <DotIcon rows={more} />
        </IconButton>
      </div>
    </div>
  );
};
