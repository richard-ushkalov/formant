import './player-bar.css';
import type { Track } from '../types.ts';

import {
  DotIcon,
  Drop,
  EdgeBar,
  IconButton,
  Marquee,
  RollingText,
  pause,
  play,
} from '../black-water/index.ts';

type PlayerBarProps = {
  track: Track;
  isPlaying: boolean;
  onToggle: () => void;
};

export const PlayerBar = ({ track, isPlaying, onToggle }: PlayerBarProps) => (
  <EdgeBar edge='bottom'>
    <div className='player-bar'>
      <div className='player-bar__label'>
        <Drop className='player-bar__drop' />
        <Marquee label={`${track.trackName} — ${track.artistName}`}>
          <RollingText text={track.trackName} />
          <span>—</span>
          <RollingText text={track.artistName} />
          <span aria-hidden='true'>•</span>
        </Marquee>
      </div>
      <IconButton
        className='player-bar__toggle'
        label={isPlaying ? 'Pause' : 'Play'}
        onClick={onToggle}
      >
        <DotIcon rows={isPlaying ? pause : play} motion='morph' />
      </IconButton>
    </div>
  </EdgeBar>
);
