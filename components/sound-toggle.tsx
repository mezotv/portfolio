"use client";

import { SpeakerHighIcon, SpeakerSlashIcon } from "@phosphor-icons/react";
import { useSyncExternalStore } from "react";
import {
  getServerSoundPreference,
  getSoundPreference,
  setSoundPreference,
  subscribeToSoundPreference,
} from "@/lib/sound";

function toggleSound() {
  return setSoundPreference(!getSoundPreference());
}

export function SoundToggle() {
  const enabled = useSyncExternalStore(
    subscribeToSoundPreference,
    getSoundPreference,
    getServerSoundPreference
  );
  const Icon = enabled ? SpeakerHighIcon : SpeakerSlashIcon;

  return (
    <button
      aria-label="Interface sounds"
      aria-pressed={enabled}
      className="group flex h-9 w-9 cursor-pointer items-center justify-center rounded-md p-2 transition-all hover:bg-zinc-100 focus:outline-none focus:ring-2 focus:ring-zinc-400 focus:ring-offset-2 focus:ring-offset-white dark:focus:ring-zinc-600 dark:focus:ring-offset-black dark:hover:bg-zinc-800"
      onClick={toggleSound}
      title={enabled ? "Mute sounds" : "Unmute sounds"}
      type="button"
    >
      <Icon className="h-[1.2rem] w-[1.2rem]" />
    </button>
  );
}
