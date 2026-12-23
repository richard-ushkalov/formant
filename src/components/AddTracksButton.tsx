import './add-tracks-button.css';
import { useRef } from 'react';

import { DotIcon, IconButton, fileAdd } from '../black-water/index.ts';

type AddTracksButtonProps = {
  onFilesSelected: (files: File[]) => void;
};

export const AddTracksButton = ({ onFilesSelected }: AddTracksButtonProps) => {
  const inputRef = useRef<HTMLInputElement>(null);

  return (
    <>
      <input
        type='file'
        accept='audio/*'
        multiple
        hidden
        ref={inputRef}
        onChange={event => {
          const files = Array.from(event.currentTarget.files ?? []);
          if (files.length === 0) return;

          onFilesSelected(files);
          event.currentTarget.value = '';
        }}
      />
      <IconButton
        className='add-tracks-button'
        size='small'
        label='Add tracks from file'
        onClick={() => {
          inputRef.current?.click();
        }}
      >
        <DotIcon motion='morph' rows={fileAdd} />
      </IconButton>
    </>
  );
};
