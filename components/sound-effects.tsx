"use client";

import { setEnabled, setVolume } from "@anaarsonist/ruido";
import { useBind } from "@anaarsonist/ruido/react";
import { useEffect } from "react";
import { SOUND_VOLUME } from "@/lib/constants";
import { getSoundPreference, subscribeToSoundPreference } from "@/lib/sound";

export function SoundEffects() {
  useBind();

  useEffect(() => {
    const syncPreference = () => setEnabled(getSoundPreference());

    setVolume(SOUND_VOLUME);
    syncPreference();

    return subscribeToSoundPreference(syncPreference);
  }, []);

  return null;
}
