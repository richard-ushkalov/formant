import { useCallback, useState } from 'react';

import type { Track } from '../types.ts';

const LocalImage = ({ artwork }: { artwork: Blob }) => {
  const [failedArtwork, setFailedArtwork] = useState<Blob>();

  const attachImage = useCallback(
    (image: HTMLImageElement | null) => {
      if (!image) return;
      const url = URL.createObjectURL(artwork);
      image.src = url;
      return () => URL.revokeObjectURL(url);
    },
    [artwork],
  );

  if (failedArtwork === artwork) return null;

  return (
    <img
      className='track-item__image'
      ref={attachImage}
      loading='lazy'
      decoding='async'
      alt=''
      onError={() => setFailedArtwork(artwork)}
    />
  );
};

export const TrackImage = ({ track }: { track: Track }) => {
  if ('file' in track) {
    return track.artwork ? <LocalImage artwork={track.artwork} /> : null;
  }

  const coverUrl = (size: number) =>
    track.artworkUrl100.replace('100x100bb', `${size}x${size}bb`);
  const coverSrcSet = [600, 900, 1200, 1800]
    .map(size => `${coverUrl(size)} ${size}w`)
    .join(', ');

  return (
    <img
      className='track-item__image'
      src={coverUrl(600)}
      srcSet={coverSrcSet}
      sizes='70vw'
      alt=''
    />
  );
};
