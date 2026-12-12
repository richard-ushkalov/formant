import { tracks } from './data.ts';

import { NavigationBar } from './components/NavigationBar.tsx';
import { TrackList } from './components/TrackList.tsx';
import { EdgeBar } from './black-water/index.ts';

export const App = () => {
  return (
    <div className='layout'>
      <EdgeBar edge='top'>
        <NavigationBar section='tracks' />
      </EdgeBar>

      <TrackList tracks={tracks} />
    </div>
  );
};
