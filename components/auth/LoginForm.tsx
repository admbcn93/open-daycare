"use client";

import Link from "next/link";
import { useState } from "react";
import { IconLogo } from "@/components/shared/icons";

type Role = "staff" | "parent";

const DEFAULT_EMAIL: Record<Role, string> = {
  staff: "caro@opendaycare.com",
  parent: "lucia.fernandez@gmail.com",
};

const STAFF_BUTTON_CLASS =
  "flex flex-1 items-center gap-[9px] rounded-[14px] border-[1.5px] border-[#F2937A] bg-[#FBE3D8] px-[14px] py-[13px] text-[14px] font-bold text-[#D9583C] transition-[.15s]";
const STAFF_BUTTON_CLASS_UNSELECTED =
  "flex flex-1 items-center gap-[9px] rounded-[14px] border-[1.5px] border-[#EADFD0] bg-[#fff] px-[14px] py-[13px] text-[14px] font-bold text-[#6E6359] transition-[.15s]";
const PARENT_BUTTON_CLASS =
  "flex flex-1 items-center gap-[9px] rounded-[14px] border-[1.5px] border-[#F2937A] bg-[#FBE3D8] px-[14px] py-[13px] text-[14px] font-bold text-[#D9583C] transition-[.15s]";
const PARENT_BUTTON_CLASS_UNSELECTED =
  "flex flex-1 items-center gap-[9px] rounded-[14px] border-[1.5px] border-[#EADFD0] bg-[#fff] px-[14px] py-[13px] text-[14px] font-bold text-[#6E6359] transition-[.15s]";

function StaffIcon() {
  return (
    <svg
      className="h-[18px] w-[18px]"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
  );
}

function ParentIcon() {
  return (
    <svg
      className="h-[18px] w-[18px]"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
      <circle cx="12" cy="7" r="4" />
    </svg>
  );
}

export function LoginForm() {
  const [role, setRole] = useState<Role>("staff");
  const email = DEFAULT_EMAIL[role];
  const loginHref = role === "staff" ? "/" : "/familia-feed";

  return (
    <div className="grid grid-cols-[1.05fr_1fr] bg-[#F6ECDF]">
      <div className="relative overflow-hidden bg-[linear-gradient(155deg,#F6A98E_0%,#F2937A_45%,#EC7E62_100%)] flex flex-col justify-between p-[56px_60px] text-[#fff]">
        <div className="absolute top-[-140px] right-[-120px] h-[420px] w-[420px] rounded-full bg-[rgba(255,255,255,.12)]" />
        <div className="absolute bottom-[-110px] left-[-80px] h-[300px] w-[300px] rounded-full bg-[rgba(255,255,255,.1)]" />
        <div className="flex items-center gap-[13px] relative">
          <div className="flex-none w-[46px] h-[46px] rounded-[14px] bg-[rgba(255,255,255,.22)] flex items-center justify-center">
            <IconLogo className="h-[26px] w-[26px] text-[#fff]" />
          </div>
          <span className="font-fredoka text-[21px] font-semibold tracking-[0.5px]">OpenDayCare</span>
        </div>
        <div className="relative">
          <h1 className="font-fredoka text-[42px] font-semibold leading-[1.12] mb-[18px]">
            El día de cada niño,
            <br />
            compartido con su familia.
          </h1>
          <p className="text-[17px] leading-[1.6] my-0 max-w-[430px] text-[rgba(255,255,255,.92)]">
            Publicá momentos, gestioná las salas y mantené a las familias cerca, desde un solo lugar.
          </p>
        </div>
        <div className="relative text-[14px] text-[rgba(255,255,255,.9)]">🌿 Guardería Sala Soles</div>
      </div>

      <div className="flex items-center justify-center p-[40px]">
        <div className="w-full max-w-[392px]">
          <h2 className="font-fredoka text-[30px] font-semibold text-[#3F362E] mb-[6px]">Iniciar sesión</h2>
          <p className="text-[#94887B] text-[15px] mb-[28px]">Ingresá para ver el día de hoy.</p>

          <div className="text-[12px] font-bold tracking-[0.7px] text-[#94887B] mb-[9px]">INGRESO COMO</div>
          <div className="flex gap-[10px] mb-[22px]">
            <button
              type="button"
              onClick={() => setRole("staff")}
              className={role === "staff" ? STAFF_BUTTON_CLASS : STAFF_BUTTON_CLASS_UNSELECTED}
            >
              <StaffIcon />
              Personal
            </button>
            <button
              type="button"
              onClick={() => setRole("parent")}
              className={role === "parent" ? PARENT_BUTTON_CLASS : PARENT_BUTTON_CLASS_UNSELECTED}
            >
              <ParentIcon />
              Familia
            </button>
          </div>

          <div className="text-[12px] font-bold tracking-[0.7px] text-[#94887B] mb-[8px]">EMAIL</div>
          <input
            type="email"
            value={email}
            readOnly
            className="w-full rounded-[14px] border-[1.5px] border-[#EADFD0] bg-[#fff] px-[16px] py-[14px] text-[15px] text-[#3F362E] mb-[18px]"
          />

          <div className="text-[12px] font-bold tracking-[0.7px] text-[#94887B] mb-[8px]">CONTRASEÑA</div>
          <input
            type="password"
            placeholder="••••••••"
            className="w-full rounded-[14px] border-[1.5px] border-[#EADFD0] bg-[#fff] px-[16px] py-[14px] text-[15px] text-[#3F362E] mb-[10px]"
          />

          <div className="text-right mb-[20px]">
            <span className="text-[#C5503A] text-[13.5px] font-bold cursor-pointer">¿Olvidaste tu contraseña?</span>
          </div>

          <Link
            href={loginHref}
            className="block w-full py-[15px] text-center rounded-[15px] bg-[linear-gradient(180deg,#F4977E,#EE8164)] text-[16px] font-extrabold text-[#fff] shadow-[0_10px_22px_-8px_rgba(238,129,100,.7)]"
          >
            Iniciar sesión
          </Link>

          <p className="mt-[24px] mb-0 text-center text-[14.5px] text-[#94887B]">
            ¿Te invitó la guardería?{" "}
            <Link href="/activar-cuenta" className="font-extrabold text-[#C5503A]">
              Activá tu cuenta
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
