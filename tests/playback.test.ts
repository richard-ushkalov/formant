import assert from 'node:assert/strict';
import { test } from 'node:test';

import type { ITunesTrack, LocalTrack } from '../src/types.ts';

import { getPlaybackAction, getQueueTracks } from '../src/playback.ts';

const catalog: ITunesTrack = {
  trackId: 7,
  trackName: 'Echo',
  artistName: 'Trio',
  artworkUrl100: '',
};

const local: LocalTrack = {
  trackId: 'local',
  trackName: '  echo ',
  artistName: 'TRIO',
  file: new File([], 'echo.mp3'),
};

test('a different artist with the same title cannot replace the playing track', () => {
  const other = { ...local, artistName: 'Duo' };
  assert.deepEqual(getPlaybackAction(catalog, [other], other, false), {
    type: 'unavailable',
  });
});

test('a catalog card can select a matching imported file', () => {
  assert.deepEqual(getPlaybackAction(catalog, [local], undefined, true), {
    type: 'switch',
    track: local,
  });
});

test('both cards toggle the same source without reloading it', () => {
  for (const card of [catalog, local]) {
    assert.equal(getPlaybackAction(card, [local], local, false).type, 'pause');
    assert.equal(getPlaybackAction(card, [local], local, true).type, 'resume');
  }
});

test('selecting a different file with identical tags still switches the source', () => {
  const second = {
    ...local,
    trackId: 'second',
    file: new File([], 'copy.mp3'),
  };
  assert.deepEqual(getPlaybackAction(second, [local, second], local, false), {
    type: 'switch',
    track: second,
  });
});

test('an empty queue has no current track or next action', () => {
  assert.deepEqual(getQueueTracks([]), {
    currentTrack: undefined,
    nextTrack: undefined,
  });
});

test('the queue follows import order even when metadata changes', () => {
  const second = { ...local, trackId: 'second' };
  const third = { ...local, trackId: 'third' };
  assert.deepEqual(getQueueTracks([local, second]), {
    currentTrack: local,
    nextTrack: second,
  });

  const updated = { ...second, trackName: 'New title' };
  const queue = [local, updated, third];
  assert.deepEqual(getQueueTracks(queue, second.trackId), {
    currentTrack: updated,
    nextTrack: third,
  });
  assert.equal(getQueueTracks(queue, third.trackId).nextTrack, undefined);
});

test('appending a file makes it available at the old end of the queue', () => {
  const added = { ...local, trackId: 'added' };
  assert.equal(getQueueTracks([local], local.trackId).nextTrack, undefined);
  assert.equal(getQueueTracks([local, added], local.trackId).nextTrack, added);
});
