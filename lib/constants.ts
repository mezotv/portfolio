export const SITE_URL =
  process.env.NEXT_PUBLIC_BASE_URL || "https://dominikkoch.dev";

export const HOME_URL = `${SITE_URL}/`;

export const SITE_CREATED_AT = "2025-06-22T15:36:04+02:00";

export const CHATGPT_BASE_URL = "https://chatgpt.com/";
export const CLAUDE_BASE_URL = "https://claude.ai/new";

export const COPY_FEEDBACK_RESET_MS = 2000;

export const WORDS_PER_MINUTE = 200;

export const BIRTH_MOMENT = {
  day: 17,
  hour: 11,
  minute: 12,
  month: 0,
  utcOffsetHours: 1,
  year: 2005,
} as const;

export const AGE_DECIMALS = 11;

export const RUIDO_URL = "https://ruido.ana.sh/";
export const RUIDO_AUTHOR_URL = "https://x.com/anahoward";
export const SOUND_STORAGE_KEY = "dominikkoch-sound";
export const SOUND_VOLUME = 0.5;
