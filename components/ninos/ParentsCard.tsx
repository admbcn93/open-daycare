import { Avatar } from "@/components/shared/Avatar";
import { IconPlus, IconPerson } from "@/components/shared/icons";
import Link from "next/link";
import type { Child, ParentStatus } from "@/data/mock/children";

interface ParentsCardProps {
  child: Child;
}

const PARENT_PILLS: Record<ParentStatus, { label: string; bg: string; color: string }> = {
  activa: { label: "ACTIVA", bg: "#CFEBD8", color: "#3E9B6C" },
  "invitación enviada": { label: "PENDIENTE", bg: "#F7E7A6", color: "#9A7B1E" },
};

export function ParentsCard({ child }: ParentsCardProps) {
  return (
    <div className="flex w-[300px] flex-none flex-col gap-[14px]">
      <Link
        href="/resumen-dia"
        className="flex w-full items-center justify-center gap-[9px] rounded-[14px] bg-[#3F362E] px-[13px] py-[13px] font-extrabold text-[15px] text-[#fff]"
      >
        <IconPerson className="h-[18px] w-[18px] text-[#fff]" />
        Resumen del día
      </Link>

      <div className="rounded-[16px] border border-[#ECE0D0] bg-[#FFFDF9] p-[18px]">
        <div className="mb-[14px] text-[12.5px] font-extrabold tracking-[0.8px] text-[#8A7C6D]">
          PADRES VINCULADOS
        </div>
        <div className="flex flex-col gap-[14px]">
          {child.parents.map((parent) => {
            const pill = PARENT_PILLS[parent.status];

            return (
              <div key={parent.id} className="flex items-center gap-[12px]">
                <Avatar
                  initials={parent.initials}
                  bg={parent.avatarBg}
                  color={parent.avatarColor}
                  size="lg"
                  fontSize={16}
                />
                <div className="min-w-0 flex-1">
                  <div className="truncate text-[14.5px] font-extrabold text-[#3F362E]">
                    {parent.name}
                  </div>
                  <div className="text-[12.5px] text-[#A89A8B]">
                    {parent.relation} · {parent.status}
                  </div>
                </div>
                <span
                  className="flex-none rounded-full px-[9px] py-[4px] text-[10.5px] font-extrabold"
                  style={{ backgroundColor: pill.bg, color: pill.color }}
                >
                  {pill.label}
                </span>
              </div>
            );
          })}
          <Link href="/vincular-padre" className="flex items-center gap-[12px] pt-[8px]">
            <span className="flex h-[40px] w-[40px] flex-none items-center justify-center rounded-full border-[1.5px] border-dashed border-[#D8CBBA] text-[#B0A290]">
              <IconPlus className="h-[18px] w-[18px]" />
            </span>
            <span className="font-extrabold text-[14.5px] text-[#C5503A]">
              Vincular otro padre
            </span>
          </Link>
        </div>
      </div>
    </div>
  );
}
