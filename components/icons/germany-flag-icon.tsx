export function GermanyFlagIcon({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      viewBox="0 0 20 14"
      xmlns="http://www.w3.org/2000/svg"
    >
      <clipPath id="germany-flag-clip">
        <rect height="14" rx="2" width="20" />
      </clipPath>
      <g clipPath="url(#germany-flag-clip)">
        <rect fill="#000" height="14" width="20" />
        <rect fill="#D00" height="9.334" width="20" y="4.667" />
        <rect fill="#FFCE00" height="4.667" width="20" y="9.333" />
      </g>
      <rect
        className="stroke-zinc-900/10 dark:stroke-zinc-100/20"
        fill="none"
        height="13"
        rx="1.5"
        width="19"
        x="0.5"
        y="0.5"
      />
    </svg>
  );
}
