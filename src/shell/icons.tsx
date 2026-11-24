interface IconProps {
  className?: string;
}

export function ArrowLeftIcon({ className = "h-3.5 w-3.5" }: IconProps) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M10.25 3.75 6 8l4.25 4.25" />
    </svg>
  );
}

export function VolumeOnIcon({ className = "h-3.5 w-3.5" }: IconProps) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M2.5 6.25h2.25L8 3.5v9L4.75 9.75H2.5a.75.75 0 0 1-.75-.75V7a.75.75 0 0 1 .75-.75Z" />
      <path d="M10.75 5.75a3.25 3.25 0 0 1 0 4.5" />
      <path d="M12.75 4a5.75 5.75 0 0 1 0 8" />
    </svg>
  );
}

export function VolumeMutedIcon({ className = "h-3.5 w-3.5" }: IconProps) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M2.5 6.25h2.25L8 3.5v9L4.75 9.75H2.5a.75.75 0 0 1-.75-.75V7a.75.75 0 0 1 .75-.75Z" />
      <path d="m10.75 6 3.5 4" />
      <path d="m14.25 6-3.5 4" />
    </svg>
  );
}

export function MotionIcon({ className = "h-3.5 w-3.5" }: IconProps) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <circle cx="10.25" cy="8" r="3.25" />
      <path d="M2.5 5.5h2.75" />
      <path d="M1.75 8h2.5" />
      <path d="M2.5 10.5h2.75" />
    </svg>
  );
}
