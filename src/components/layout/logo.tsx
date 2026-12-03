import Link from "next/link";

export function Logo({
  compact = false,
  onClick,
}: {
  compact?: boolean;
  onClick?: () => void;
}) {
  return (
    <Link href="/" className="flex items-center gap-3" onClick={onClick}>
      <span className="logo-mark">
        <svg viewBox="0 0 48 48" fill="none" aria-hidden="true">
          <path
            d="M4.5 4.5H43.5V34.5L34.5 43.5H4.5V4.5Z"
            stroke="currentColor"
            strokeOpacity=".42"
          />
          <path
            d="M32.8 15.6A11.5 11.5 0 1 0 35.5 23"
            stroke="currentColor"
            strokeWidth="2.8"
            strokeLinecap="square"
          />
          <path
            d="M24 23H38M35 20L38 23L35 26"
            stroke="var(--orange)"
            strokeWidth="2.6"
            strokeLinecap="square"
            strokeLinejoin="miter"
          />
        </svg>
      </span>
      {!compact && (
        <span className="flex flex-col leading-none">
          <span className="text-[16px] font-semibold tracking-[0.16em] text-ink">
            GUANJINLIN
          </span>
          <span className="mt-1.5 flex items-center gap-2">
            <span className="h-px w-4 bg-orange" />
            <span className="font-mono text-[8px] tracking-[0.3em] text-muted">
              MACHINERY
            </span>
          </span>
        </span>
      )}
    </Link>
  );
}
