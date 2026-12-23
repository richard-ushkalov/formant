import { useSyncExternalStore } from 'react';

const preference = window.matchMedia('(prefers-reduced-motion: reduce)');

const subscribe = (update: () => void) => {
  preference.addEventListener('change', update);
  return () => preference.removeEventListener('change', update);
};

export const useReducedMotion = () =>
  useSyncExternalStore(subscribe, () => preference.matches);
