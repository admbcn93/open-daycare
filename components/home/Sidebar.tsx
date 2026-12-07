"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import {
  IconBell,
  IconFeed,
  IconHamburger,
  IconKids,
  IconLogo,
  IconLogout,
  IconPlus,
  IconUser,
} from "@/components/shared/icons";
import { Avatar } from "@/components/shared/Avatar";

const NAV_ITEMS = [
  { label: "Feed", href: "/", icon: IconFeed },
  { label: "Niños", href: "/ninos", icon: IconKids },
  { label: "Avisos", href: "/avisos", icon: IconBell },
  { label: "Mi cuenta", href: "/mi-cuenta", icon: IconUser },
];

interface SidebarContentProps {
  pathname: string;
  onClose: () => void;
}

function SidebarContent({ pathname, onClose }: SidebarContentProps) {
  return (
    <>
      <Link href="/" className="flex items-center gap-[11px] px-[8px] pb-[22px]">
        <div className="flex h-[38px] w-[38px] flex-none items-center justify-center rounded-[12px] bg-[linear-gradient(155deg,#F8C3A8,#F2937A)]">
          <IconLogo className="h-[21px] w-[21px] text-[#fff]" />
        </div>
        <div>
          <div className="font-fredoka text-[17px] leading-[1] font-semibold text-[#3F362E]">
            OpenDayCare
          </div>
          <div className="mt-[2px] text-[11.5px] text-[#A89A8B]">Sala Soles</div>
        </div>
      </Link>

      <Link
        href="/crear-publicacion"
        className="mb-[18px] flex w-full items-center justify-center gap-[8px] rounded-[14px] bg-[linear-gradient(180deg,#F4977E,#EE8164)] px-[12px] py-[12px] font-extrabold text-[14.5px] text-[#fff] shadow-[0_8px_18px_-8px_rgba(238,129,100,0.75)]"
      >
        <IconPlus className="h-[17px] w-[17px] text-[#fff]" />
        Nueva publicación
      </Link>

      <nav className="flex flex-1 flex-col gap-[4px]">
        {NAV_ITEMS.map((item) => {
          const active =
            item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={onClose}
              className={
                active
                  ? "flex items-center gap-3 rounded-[12px] bg-[#FBE3D8] px-[12px] py-[11px] font-bold text-[14.5px] text-[#D9583C]"
                  : "flex items-center gap-3 rounded-[12px] bg-transparent px-[12px] py-[11px] font-semibold text-[14.5px] text-[#6E6359]"
              }
            >
              <Icon className="h-[19px] w-[19px]" />
              {item.label}
            </Link>
          );
        })}
      </nav>

      <div className="mt-[10px] border-t border-[#ECE0D0] pt-[14px]">
        <div className="flex items-center gap-[11px] px-[8px] py-[6px]">
          <Avatar initials="C" bg="#F2937A" color="#fff" size="lg" fontSize={16} />
          <div className="min-w-0 flex-1">
            <div className="truncate text-[14px] font-extrabold text-[#3F362E]">
              Caro Giménez
            </div>
            <div className="text-[12px] text-[#A89A8B]">Maestra · Soles</div>
          </div>
          <Link
            href="/login"
            title="Cerrar sesión"
            className="flex h-[32px] w-[32px] flex-none items-center justify-center rounded-[10px] bg-[#F6ECDF] text-[#94887B]"
          >
            <IconLogout className="h-[16px] w-[16px]" />
          </Link>
        </div>
      </div>
    </>
  );
}

export function Sidebar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <>
      <aside className="hidden md:flex md:w-[248px] md:flex-col md:sticky md:top-0 md:h-screen md:bg-[#FFFDF9] md:border md:border-[#ECE0D0] md:px-4 md:py-[24px]">
        <SidebarContent pathname={pathname} onClose={() => setOpen(false)} />
      </aside>

      <header className="fixed top-0 left-0 right-0 z-40 md:hidden">
        <div className="flex h-[60px] items-center border-b border-[#ECE0D0] bg-[#F6ECDF] px-[16px]">
          <button
            type="button"
            aria-label="Abrir menú"
            onClick={() => setOpen(true)}
            className="flex h-[38px] w-[38px] items-center justify-center rounded-[10px] bg-[#F6ECDF] text-[#3F362E]"
          >
            <IconHamburger className="h-[22px] w-[22px]" />
          </button>
        </div>
      </header>

      {open && (
        <div className="fixed inset-0 z-50">
          <div
            className="absolute inset-0 bg-[#3F362E]/50"
            onClick={() => setOpen(false)}
          />
          <aside className="absolute left-0 top-0 h-screen w-[280px] max-w-[85vw] overflow-y-auto border-r border-[#ECE0D0] bg-[#FFFDF9] px-4 py-[24px]">
            <SidebarContent pathname={pathname} onClose={() => setOpen(false)} />
          </aside>
        </div>
      )}
    </>
  );
}
