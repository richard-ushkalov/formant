import './track-item.css';

import type { Track } from '../types.ts';

import { DotIcon, IconButton, more } from '../black-water/index.ts';

type TrackItemProps = {
  track: Track;
};

export const TrackItem = ({ track }: TrackItemProps) => {
  return (
    <li className='track-item'>
      <div className='track-item__info'>
        <p className='track-item__title'>{track.trackName}</p>
        <p className='track-item__artist'>{track.artistName}</p>
      </div>
      <div className='track-item__artwork'>
        <img className='track-item__cover' src={track.artworkUrl100} alt='' />
        <IconButton
          className='track-item__more'
          label={`More options for ${track.trackName}`}
        >
          <DotIcon rows={more} />
        </IconButton>
      </div>
    </li>
  );
};
