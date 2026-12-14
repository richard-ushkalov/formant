import './navigation-bar.css';
import type { CSSProperties } from 'react';

import { Drop, ProgressiveBlur } from '../black-water/index.ts';

type Section = 'albums' | 'tracks' | 'artists' | 'playlists';

const sections: Section[] = ['albums', 'tracks', 'artists', 'playlists'];

type NavigationBarProps = {
  section: Section;
};

export const NavigationBar = ({ section }: NavigationBarProps) => {
  const index = sections.indexOf(section);

  return (
    <nav className='navigation-bar' aria-label='Sections'>
      <Drop className='navigation-bar__drop' />
      <span className='navigation-bar__pointer' aria-hidden='true'>
        •
      </span>
      <ul
        className='navigation-bar__list'
        style={
          {
            '--index': index,
          } as CSSProperties
        }
      >
        {sections.map(item => (
          <li
            key={item}
            className='navigation-bar__item'
            aria-current={item === section ? 'page' : undefined}
          >
            {item}
          </li>
        ))}
      </ul>
      <ProgressiveBlur
        className='navigation-bar__blur navigation-bar__blur--left'
        direction='right'
      />
      <ProgressiveBlur
        className='navigation-bar__blur navigation-bar__blur--right'
        direction='left'
      />
    </nav>
  );
};
