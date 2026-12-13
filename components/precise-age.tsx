"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { AGE_DECIMALS, BIRTH_MOMENT } from "@/lib/constants";
import { getPreciseAge } from "@/utils/age";

declare global {
  interface Window {
    __AGE_NOW__?: number;
  }
}

const AGE_ELEMENT_ID = "age";

const formatAge = (now: number) =>
  getPreciseAge(now, BIRTH_MOMENT).toFixed(AGE_DECIMALS);

const prePaintScript = `(function(){var n=Date.now();window.__AGE_NOW__=n;var e=document.getElementById(${JSON.stringify(
  AGE_ELEMENT_ID
)});if(e){e.textContent=(${getPreciseAge.toString()})(n,${JSON.stringify(
  BIRTH_MOMENT
)}).toFixed(${AGE_DECIMALS});}})();`;

const useIsomorphicLayoutEffect =
  typeof window === "undefined" ? useEffect : useLayoutEffect;

function getInitialAge(wholeAge: number): string {
  if (typeof window === "undefined") {
    return String(wholeAge);
  }
  return formatAge(window.__AGE_NOW__ ?? Date.now());
}

export function PreciseAge({ wholeAge }: { wholeAge: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [initialAge] = useState(() => getInitialAge(wholeAge));

  useIsomorphicLayoutEffect(() => {
    window.__AGE_NOW__ = undefined;
    let frame = 0;
    const tick = () => {
      if (ref.current) {
        ref.current.textContent = formatAge(Date.now());
      }
      frame = requestAnimationFrame(tick);
    };
    tick();
    return () => cancelAnimationFrame(frame);
  }, []);

  return (
    <>
      <span
        className="precise-age"
        id={AGE_ELEMENT_ID}
        ref={ref}
        suppressHydrationWarning
      >
        {initialAge}
      </span>
      <script
        // biome-ignore lint/security/noDangerouslySetInnerHtml: sets the age before first paint so it never snaps
        dangerouslySetInnerHTML={{ __html: prePaintScript }}
        suppressHydrationWarning
      />
    </>
  );
}
