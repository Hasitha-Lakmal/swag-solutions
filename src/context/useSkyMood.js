import { createContext, useContext } from 'react';

export const SkyMoodContext = createContext({
  mood: 'morning',
  setMood: () => {},
});

export function useSkyMood() {
  return useContext(SkyMoodContext);
}
