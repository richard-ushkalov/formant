import './add-tracks-button.css';
import { useRef } from 'react';

import { DotIcon, IconButton, fileAdd } from '../black-water/index.ts';

type AddTracksButtonProps = {
  onFilesSelected: (files: File[]) => void;
};

const audioTypes = [
  '.mp3,audio/mpeg',
  '.m4a,.m4b,audio/mp4,audio/x-m4a',
  '.aac,audio/aac',
  '.wav,.wave,audio/wav,audio/x-wav',
  '.flac,audio/flac',
  '.aif,.aiff,.aifc,audio/aiff',
  '.caf,audio/x-caf',
  '.ogg,.oga,.opus,audio/ogg,audio/opus',
  '.weba,audio/webm',
].join(',');

export const AddTracksButton = ({ onFilesSelected }: AddTracksButtonProps) => {
  const inputRef = useRef<HTMLInputElement>(null);

  return (
    <>
      <input
        type='file'
        accept={audioTypes}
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
