import { cacheLife } from "next/cache";

// biome-ignore lint/suspicious/useAwait: "use cache" requires async; computation is synchronous
export async function Copyright() {
  "use cache";
  cacheLife("days");

  return (
    <p className="text-sm text-zinc-900 dark:text-muted-foreground">
      © {new Date().getFullYear()} Dominik Koch
    </p>
  );
}
