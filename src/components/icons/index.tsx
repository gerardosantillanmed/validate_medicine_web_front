import type { SVGProps } from 'react';

export type AppIconProps = SVGProps<SVGSVGElement>;

function BaseIcon({
  children,
  strokeWidth = 1.75,
  'aria-hidden': ariaHidden = true,
  ...props
}: AppIconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden={ariaHidden}
      {...props}
    >
      {children}
    </svg>
  );
}

export function MailIcon(props: AppIconProps) {
  return (
    <BaseIcon {...props}>
      <rect x="3" y="5" width="18" height="14" rx="2.5" />
      <path d="m3 7 9 6 9-6" />
    </BaseIcon>
  );
}

export function LockIcon(props: AppIconProps) {
  return (
    <BaseIcon {...props}>
      <rect x="5" y="11" width="14" height="10" rx="2.5" />
      <path d="M8 11V7a4 4 0 1 1 8 0v4" />
    </BaseIcon>
  );
}

export function EyeIcon(props: AppIconProps) {
  return (
    <BaseIcon {...props}>
      <path d="M2.458 12C3.732 7.943 7.523 5 12 5s8.268 2.943 9.542 7c-1.274 4.057-5.065 7-9.542 7S3.732 16.057 2.458 12Z" />
      <circle cx="12" cy="12" r="3" />
    </BaseIcon>
  );
}

export function EyeOffIcon(props: AppIconProps) {
  return (
    <BaseIcon {...props}>
      <path d="M3 3l18 18" />
      <path d="M10.584 10.587A3 3 0 0 0 13.414 13.417" />
      <path d="M9.88 5.09A9.95 9.95 0 0 1 12 5c4.477 0 8.268 2.943 9.542 7a9.97 9.97 0 0 1-1.976 3.592" />
      <path d="M6.61 6.612A9.97 9.97 0 0 0 2.458 12c1.274 4.057 5.065 7 9.542 7a9.96 9.96 0 0 0 4.39-1.012" />
    </BaseIcon>
  );
}

export function InfoIcon(props: AppIconProps) {
  return (
    <BaseIcon {...props} strokeWidth={2}>
      <circle cx="12" cy="12" r="10" />
      <line x1="12" y1="8" x2="12" y2="12" />
      <line x1="12" y1="16" x2="12.01" y2="16" />
    </BaseIcon>
  );
}
export function InteractionsIcon(props: AppIconProps) {
  return (
    <BaseIcon {...props}>
      <path d="m10.5 20.5 10-10a4.95 4.95 0 1 0-7-7l-10 10a4.95 4.95 0 1 0 7 7Z" />
      <path d="m8.5 8.5 7 7" />
    </BaseIcon>
  );
}

export function EditIcon(props: AppIconProps) {
  return (
    <BaseIcon {...props}>
      <path d="M12 20h9" />
      <path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z" />
    </BaseIcon>
  );
}
