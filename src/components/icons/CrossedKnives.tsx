interface CrossedKnivesProps {
  className?: string
}

export function CrossedKnives({ className }: CrossedKnivesProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 120 80"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M10 70 L55 10 L60 14 L18 72 Z"
        fill="currentColor"
        opacity="0.35"
      />
      <path
        d="M110 70 L65 10 L60 14 L102 72 Z"
        fill="currentColor"
        opacity="0.35"
      />
      <rect x="52" y="8" width="16" height="8" rx="2" fill="currentColor" opacity="0.5" />
      <rect x="48" y="62" width="24" height="10" rx="2" fill="currentColor" opacity="0.5" />
    </svg>
  )
}
