import type { PostType } from "@/data/mock/posts";

export interface StatusStyle {
  label: string;
  dotColor: string;
  bg: string;
  color: string;
}

export const STATUS_STYLES: Record<PostType, StatusStyle> = {
  logro: {
    label: "LOGRO",
    dotColor: "#3E9B6C",
    bg: "#CFEBD8",
    color: "#3E9B6C",
  },
  actividad: {
    label: "ACTIVIDAD",
    dotColor: "#2E89A6",
    bg: "#C7E7F1",
    color: "#2E89A6",
  },
  anuncio: {
    label: "ANUNCIO",
    dotColor: "#4E72C8",
    bg: "#CCD8F4",
    color: "#4E72C8",
  },
};

interface StatusPillProps {
  label: string;
  dotColor: string;
  bg: string;
  color: string;
}

export function StatusPill({ label, dotColor, bg, color }: StatusPillProps) {
  return (
    <div
      className="flex items-center gap-[7px] rounded-full px-[12px] py-[6px]"
      style={{ backgroundColor: bg }}
    >
      <span
        className="h-[8px] w-[8px] rounded-full"
        style={{ backgroundColor: dotColor }}
      />
      <span
        className="text-[12px] font-extrabold tracking-[0.5px]"
        style={{ color }}
      >
        {label}
      </span>
    </div>
  );
}
