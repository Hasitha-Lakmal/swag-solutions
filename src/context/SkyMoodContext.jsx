import React, { useState } from 'react';
import { SkyMoodContext } from './useSkyMood';

export function SkyMoodProvider({ children }) {
  const [mood, setMood] = useState('morning');
  return (
    <SkyMoodContext.Provider value={{ mood, setMood }}>
      {children}
    </SkyMoodContext.Provider>
  );
}
