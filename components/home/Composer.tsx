import { Avatar } from "@/components/shared/Avatar";
import { IconPhoto } from "@/components/shared/icons";
import Link from "next/link";

export function Composer() {
  return (
    <Link
      href="/crear-publicacion"
      className="mb-6 flex items-center gap-3.5 rounded-[18px] border border-[#ECE0D0] bg-[#FFFDF9] px-[18px] py-[14px] shadow-[0_4px_14px_-10px_rgba(120,90,60,0.4)]"
    >
      <Avatar initials="C" bg="#F2937A" color="#fff" size="sm" fontSize={16} />
      <span className="flex-1 text-[15px] text-[#A89A8B]">Compartí un momento…</span>
      <span className="flex h-[38px] w-[38px] items-center justify-center rounded-[12px] bg-[#FBE3D8] text-[#E0654A]">
        <IconPhoto className="h-[19px] w-[19px]" />
      </span>
    </Link>
  );
}
