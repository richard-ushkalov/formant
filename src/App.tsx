import { useAudioPlayer } from './useAudioPlayer.ts';
import { useTrackLibrary } from './useTrackLibrary.ts';

import { EdgeBar, StatusDrop } from './black-water/index.ts';

import { AddTracksButton } from './components/AddTracksButton.tsx';
import { NavigationBar } from './components/NavigationBar.tsx';
import { PlayerBar } from './components/PlayerBar.tsx';
import { TrackList } from './components/TrackList.tsx';
import { usePlayerStatus } from './usePlayerStatus.tsx';

export const App = () => {
  const { tracks, localTracks, addFiles, empty, catalogState } =
    useTrackLibrary();
  const {
    currentTrack,
    activeCardId,
    isPlaying,
    selectTrack,
    playNext,
    audioProps,
    notice,
  } = useAudioPlayer(localTracks);
  const status = usePlayerStatus(catalogState, empty, notice);
  const displayedTrack = currentTrack ?? tracks[0];

  return (
    <div className='layout'>
      <EdgeBar edge='top'>
        <StatusDrop status={status} />
        <NavigationBar section='tracks' />
      </EdgeBar>

      {empty ? (
        <p className='layout__empty'>
          {catalogState === 'failed'
            ? "Couldn't load tracks."
            : 'No tracks found.'}{' '}
          Add a local audio file to start.
        </p>
      ) : (
        <TrackList
          tracks={tracks}
          activeCardId={activeCardId}
          onTrackSelect={selectTrack}
        />
      )}

      <audio {...audioProps} />
      {displayedTrack && (
        <PlayerBar
          track={displayedTrack}
          isPlaying={isPlaying}
          onToggle={() => selectTrack(displayedTrack)}
          onNext={playNext}
        />
      )}
      <AddTracksButton onFilesSelected={addFiles} />
    </div>
  );
};
