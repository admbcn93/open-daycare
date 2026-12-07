import type { ReactNode } from "react";

export type AvatarSize = "sm" | "md" | "lg" | "xl";

const SIZE_CLASSES: Record<AvatarSize, string> = {
  sm: "h-10 w-10",
  md: "h-11 w-11",
  lg: "h-[38px] w-[38px]",
  xl: "h-[84px] w-[84px]",
};

interface AvatarProps {
  initials: string;
  bg: string;
  color: string;
  size?: AvatarSize;
  fontSize?: number;
  icon?: ReactNode;
}

export function Avatar({
  initials,
  bg,
  color,
  size = "md",
  fontSize = 16,
  icon,
}: AvatarProps) {
  return (
    <div
      className={`flex flex-none items-center justify-center rounded-full ${SIZE_CLASSES[size]}`}
      style={{ backgroundColor: bg, color }}
    >
      {icon ?? (
        <span
          style={{
            fontFamily: "var(--font-fredoka)",
            fontWeight: 600,
            fontSize: `${fontSize}px`,
          }}
        >
          {initials}
        </span>
      )}
    </div>
  );
}
