export type Track = ITunesTrack | LocalTrack;

export type ITunesTrack = {
  trackId: number;
  trackName: string;
  artistName: string;
  artworkUrl100: string;
};

export type LocalTrack = {
  trackId: string;
  file: File;
};
