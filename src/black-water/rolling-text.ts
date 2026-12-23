const segmenter = new Intl.Segmenter(undefined, { granularity: 'grapheme' });

const split = (text: string) =>
  Array.from(segmenter.segment(text), part => part.segment);

export const getRollingCells = (previous: string, text: string) => {
  const before = split(previous);
  const after = split(text);

  return Array.from(
    { length: Math.max(before.length, after.length) },
    (_, index) => ({
      from: before[index] ?? '',
      to: after[index] ?? '',
    }),
  );
};
