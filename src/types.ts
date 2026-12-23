export type Track = ITunesTrack | LocalTrack;

type TrackInfo = {
  trackName: string;
  artistName: string;
};

export type ITunesTrack = TrackInfo & {
  trackId: number;
  artworkUrl100: string;
};

export type LocalTrack = TrackInfo & {
  trackId: string;
  file: File;
  artwork?: Blob;
};
