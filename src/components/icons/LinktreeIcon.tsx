interface IconProps {
  size?: number;
  className?: string;
}

export function LinktreeIcon({ size = 18, className }: IconProps) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M12 3a5 5 0 00-5 5v8a5 5 0 0010 0V8a5 5 0 00-5-5z"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <circle cx="12" cy="8" r="2" fill="currentColor" />
    </svg>
  );
}
