interface NetmaxLogoMarkProps {
  className?: string;
}

/** Flat monochrome + pink Netmax geometric mark for the floating dark sidebar. */
export function NetmaxLogoMark({ className = 'h-8 w-8' }: NetmaxLogoMarkProps) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect x="0.75" y="0.75" width="30.5" height="30.5" rx="9" fill="#F5B9DB" />
      <path
        d="M9.5 22.5V9.5L22.5 22.5V9.5"
        stroke="#111111"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
