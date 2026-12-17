import './track-item.css';
import type { Track } from '../types.ts';

import { DotIcon, IconButton, more } from '../black-water/index.ts';

type TrackItemProps = {
  track: Track;
};

export const TrackItem = ({ track }: TrackItemProps) => {
  if ('file' in track) {
    return (
      <li className='track-item'>
        <div className='track-item__info'>
          <p className='track-item__title'>{track.file.name}</p>
          <p className='track-item__artist'>unknown</p>
        </div>
      </li>
    );
  }

  const coverUrl = (size: number) =>
    track.artworkUrl100.replace('100x100bb', `${size}x${size}bb`);

  return (
    <li className='track-item'>
      <div className='track-item__info'>
        <p className='track-item__title'>{track.trackName}</p>
        <p className='track-item__artist'>{track.artistName}</p>
      </div>
      <div className='track-item__artwork'>
        <div className='track-item__cover'>
          <img
            className='track-item__image'
            src={coverUrl(600)}
            srcSet={`${coverUrl(600)} 2x, ${coverUrl(900)} 3x`}
            alt=''
          />
        </div>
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
