import { cacheLife } from "next/cache";
import { BIRTH_MOMENT } from "@/lib/constants";
import { getPreciseAge } from "@/utils/age";

// biome-ignore lint/suspicious/useAwait: "use cache" requires async; Date.now() is the cached value
export async function getWholeAge(): Promise<number> {
  "use cache";
  cacheLife("hours");
  return Math.floor(getPreciseAge(Date.now(), BIRTH_MOMENT));
}
