import { useState, useEffect, useCallback } from 'react';

const SOUND_ENABLED_KEY = 'offscript-sound-enabled';

export function useSoundEnabled() {
  const [isSoundEnabled, setIsSoundEnabled] = useState(() => {
    if (typeof window === 'undefined') return false;
    return sessionStorage.getItem(SOUND_ENABLED_KEY) === 'true';
  });

  useEffect(() => {
    if (typeof window === 'undefined') return;
    sessionStorage.setItem(SOUND_ENABLED_KEY, isSoundEnabled.toString());
  }, [isSoundEnabled]);

  const enableSound = useCallback(() => {
    setIsSoundEnabled(true);
  }, []);

  return { isSoundEnabled, enableSound };
}
