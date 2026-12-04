import { GERMAN_AUDIO } from '../data/germanAudio';

export function hasCardAudio(cardId: string): boolean {
  return cardId in GERMAN_AUDIO;
}

let current: { unloadAsync: () => Promise<unknown> } | null = null;

/** Plays the clip for a card. Returns false when there is no clip or playback fails. */
export async function playCardAudio(cardId: string): Promise<boolean> {
  const source = GERMAN_AUDIO[cardId];
  if (source === undefined) return false;
  try {
    // Loaded lazily so screens and tests that never play audio do not need the native module.
    const { Audio } = require('expo-av');
    if (current) {
      await current.unloadAsync().catch(() => undefined);
      current = null;
    }
    await Audio.setAudioModeAsync({ playsInSilentModeIOS: true });
    const { sound } = await Audio.Sound.createAsync(source, { shouldPlay: true });
    current = sound;
    sound.setOnPlaybackStatusUpdate((s: { didJustFinish?: boolean }) => {
      if (s.didJustFinish) {
        sound.unloadAsync().catch(() => undefined);
        if (current === sound) current = null;
      }
    });
    return true;
  } catch {
    return false;
  }
}
