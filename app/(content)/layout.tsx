import { Suspense } from "react";
import { ContentHeader } from "@/components/sections/content-header";
import { Copyright } from "@/components/sections/copyright";
import { Sponsors } from "@/components/sections/sponsors";
import { getWholeAge } from "@/lib/age";
import { RUIDO_AUTHOR_URL, RUIDO_URL } from "@/lib/constants";

export default async function ContentLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const age = await getWholeAge();

  return (
    <div className="relative min-h-screen w-full overflow-hidden">
      <main className="relative z-10 mx-auto mt-16 max-w-xl px-4 py-4 text-zinc-900 dark:text-zinc-100">
        <section className="flex flex-col gap-8">
          <ContentHeader age={age} />
          {children}
        </section>

        <section className="mt-12" data-ai-ignore>
          <Suspense fallback={null}>
            <Sponsors />
          </Suspense>
        </section>
      </main>
      <footer className="relative z-50 mt-8">
        <div className="mx-auto flex max-w-xl flex-col items-center gap-2 px-4 py-4 text-center sm:flex-row sm:items-center sm:justify-between sm:gap-0 sm:text-left">
          <p className="text-sm text-zinc-900 dark:text-muted-foreground">
            Made with ❤️ by{" "}
            <span className="font-bold text-black/90 dark:text-zinc-100">
              Dominik Koch
            </span>
          </p>
          <Copyright />
        </div>
        <p className="mx-auto max-w-xl px-4 pb-4 text-center text-muted-foreground text-xs sm:text-left">
          Interface sounds by{" "}
          <a
            className="underline underline-offset-4 transition-colors hover:text-zinc-900 dark:hover:text-zinc-100"
            href={RUIDO_URL}
            rel="noopener"
            target="_blank"
          >
            ruido
          </a>
          , made by{" "}
          <a
            className="underline underline-offset-4 transition-colors hover:text-zinc-900 dark:hover:text-zinc-100"
            href={RUIDO_AUTHOR_URL}
            rel="noopener"
            target="_blank"
          >
            Ana
          </a>
        </p>
      </footer>
    </div>
  );
}
