import './track-item.css';
import type { Track } from '../types.ts';

import { DotIcon, IconButton, more } from '../black-water/index.ts';

type TrackItemProps = {
  track: Track;
  onTrackSelect: (trackId: string) => void;
};

export const TrackItem = ({ track, onTrackSelect }: TrackItemProps) => {
  if ('file' in track) {
    return (
      <li className='track-item'>
        <button
          type='button'
          className='track-item__info'
          onClick={() => onTrackSelect(track.trackId)}
        >
          <span className='track-item__title'>{track.file.name}</span>
          <span className='track-item__artist'>unknown</span>
        </button>
      </li>
    );
  }

  const coverUrl = (size: number) =>
    track.artworkUrl100.replace('100x100bb', `${size}x${size}bb`);
  const coverSrcSet = [600, 900, 1200, 1800]
    .map(size => `${coverUrl(size)} ${size}w`)
    .join(', ');

  return (
    <li className='track-item track-item--with-cover'>
      <div className='track-item__info'>
        <p className='track-item__title'>{track.trackName}</p>
        <p className='track-item__artist'>{track.artistName}</p>
      </div>
      <div className='track-item__artwork'>
        <div className='track-item__cover'>
          <img
            className='track-item__image'
            src={coverUrl(600)}
            srcSet={coverSrcSet}
            sizes='70vw'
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
