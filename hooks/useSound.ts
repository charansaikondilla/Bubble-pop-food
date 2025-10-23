
import { useCallback } from 'react';

const useSound = (soundUrl: string) => {
  const play = useCallback(() => {
    try {
      const audio = new Audio(soundUrl);
      audio.volume = 0.5; // Set volume to avoid being too loud
      audio.play().catch(e => console.error("Audio play failed:", e));
    } catch (error) {
        console.error("Failed to play sound", error);
    }
  }, [soundUrl]);

  return play;
};

export default useSound;
