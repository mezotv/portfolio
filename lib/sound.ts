import { play, setEnabled, unlock } from "@anaarsonist/ruido";
import { SOUND_STORAGE_KEY } from "@/lib/constants";

const SOUND_CHANGE_EVENT = "sound-preference-change";
const SOUND_OFF = "off";
const SOUND_ON = "on";

export function getSoundPreference(): boolean {
  try {
    return localStorage.getItem(SOUND_STORAGE_KEY) !== SOUND_OFF;
  } catch {
    return true;
  }
}

export function getServerSoundPreference(): boolean {
  return true;
}

export function subscribeToSoundPreference(onChange: () => void): () => void {
  window.addEventListener(SOUND_CHANGE_EVENT, onChange);
  window.addEventListener("storage", onChange);

  return () => {
    window.removeEventListener(SOUND_CHANGE_EVENT, onChange);
    window.removeEventListener("storage", onChange);
  };
}

export async function setSoundPreference(enabled: boolean): Promise<void> {
  try {
    localStorage.setItem(SOUND_STORAGE_KEY, enabled ? SOUND_ON : SOUND_OFF);
  } catch {
    return;
  }

  setEnabled(enabled);
  window.dispatchEvent(new Event(SOUND_CHANGE_EVENT));

  if (enabled) {
    await unlock();
    play("toggle");
  }
}
