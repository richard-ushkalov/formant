import { tracks } from './data.ts';

import { NavigationBar } from './components/NavigationBar.tsx';
import { TrackList } from './components/TrackList.tsx';

export const App = () => {
  return (
    <div className='layout'>
      <NavigationBar section='tracks' />

      <TrackList tracks={tracks} />
    </div>
  );
};
