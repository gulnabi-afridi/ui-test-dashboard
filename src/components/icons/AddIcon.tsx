interface AddIconProps {
  size?: number;
  className?: string;
}

export default function AddIcon({ size = 16, className }: AddIconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 18 18"
      fill="none"
      className={className}
    >
      <path
        d="M8.75 16.75C13.15 16.75 16.75 13.15 16.75 8.75C16.75 4.35 13.15 0.75 8.75 0.75C4.35 0.75 0.75 4.35 0.75 8.75C0.75 13.15 4.35 16.75 8.75 16.75Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M5.54688 8.75195H11.9469"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M8.75 11.9527V5.55273"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
