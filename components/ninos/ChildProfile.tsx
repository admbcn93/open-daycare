import { Avatar } from "@/components/shared/Avatar";
import { IconAlertCircle } from "@/components/shared/icons";
import Link from "next/link";
import type { Child } from "@/data/mock/children";

interface ChildProfileProps {
  child: Child;
}

export function ChildProfile({ child }: ChildProfileProps) {
  return (
    <div className="flex min-w-[300px] flex-1 flex-col gap-[18px]">
      <div className="flex items-center gap-[18px]">
        <Avatar
          initials={child.initials}
          bg={child.avatarBg}
          color={child.avatarColor}
          size="xl"
          fontSize={34}
        />
        <div className="min-w-0 flex-1">
          <h1 className="font-fredoka text-[28px] font-semibold text-[#3F362E]">
            {child.name}
          </h1>
          <p className="mt-[3px] text-[15px] text-[#94887B]">
            {child.age} años · Sala {child.sala}
          </p>
        </div>
        <Link
          href="/agregar-nino"
          className="flex-none rounded-[12px] border-[1.5px] border-[#ECE0D0] bg-[#FFFDF9] px-[16px] py-[9px] font-bold text-[#6E6359]"
        >
          Editar
        </Link>
      </div>

      <div className="flex gap-[14px] rounded-[16px] bg-[#FBDAD6] p-[16px] px-[18px]">
        <div className="flex h-[40px] w-[40px] flex-none items-center justify-center rounded-[11px] bg-[#F4A8A0]">
          <IconAlertCircle className="h-[22px] w-[22px] text-[#fff]" />
        </div>
        <div>
          <div className="mb-[2px] text-[15px] font-extrabold text-[#C5413A]">
            Alergias y notas
          </div>
          <div className="text-[14.5px] leading-[1.5] text-[#B25249]">
            {child.allergies}
          </div>
        </div>
      </div>

      <div className="overflow-hidden rounded-[16px] border border-[#ECE0D0] bg-[#FFFDF9]">
        <div className="flex items-center justify-between border-b border-[#F0E6D8] px-[18px] py-[15px]">
          <span className="text-[14.5px] text-[#94887B]">Fecha de nacimiento</span>
          <span className="font-extrabold text-[14.5px] text-[#3F362E]">
            {child.birthdate}
          </span>
        </div>
        <div className="flex items-center justify-between border-b border-[#F0E6D8] px-[18px] py-[15px]">
          <span className="text-[14.5px] text-[#94887B]">Sala</span>
          <span className="font-extrabold text-[14.5px] text-[#3F362E]">
            {child.sala}
          </span>
        </div>
        <div className="flex items-center justify-between px-[18px] py-[15px]">
          <span className="text-[14.5px] text-[#94887B]">Ingreso</span>
          <span className="font-extrabold text-[14.5px] text-[#3F362E]">
            {child.ingreso}
          </span>
        </div>
      </div>
    </div>
  );
}
