import Link from "next/link";

const ACTIVACION = {
  codigo: "7K4P9",
  email: "lucia.fernandez@gmail.com",
  contrasena: "contraseña",
};

export function ActivaCuenta() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[#F6ECDF] p-[40px]">
      <div className="w-full max-w-[440px]">
        <div className="w-[58px] h-[58px] rounded-[18px] bg-[linear-gradient(155deg,#F8C3A8,#F2937A)] flex items-center justify-center mb-[22px] shadow-[0_12px_26px_-10px_rgba(238,129,100,.65)]">
          <svg
            className="h-[30px] w-[30px]"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#fff"
            strokeWidth={2.2}
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <circle cx="12" cy="12" r="4" />
            <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
          </svg>
        </div>

        <h1 className="font-fredoka text-[32px] font-semibold leading-[1.15] mb-[8px] text-[#3F362E]">
          Bienvenida a OpenDayCare
        </h1>
        <p className="text-[#94887B] text-[15.5px] leading-[1.55] my-0 mb-[26px]">
          Te invitaron a seguir el día de tu hijo. Creá tu contraseña para activar la cuenta.
        </p>

        <div className="flex items-center gap-[14px] bg-[#fff] border-[1.5px] border-[#EADFD0] rounded-[16px] p-[14px_16px] mb-[22px]">
          <div className="w-[44px] h-[44px] rounded-full bg-[#A9D9E8] text-[#1F7A93] font-fredoka font-semibold text-[19px] flex items-center justify-center">
            M
          </div>
          <div>
            <div className="text-[13px] text-[#94887B]">Te invitaron a seguir a</div>
            <div className="font-fredoka text-[17px] font-semibold text-[#3F362E]">Mateo · Sala Soles</div>
          </div>
        </div>

        <div className="text-[12px] font-bold tracking-[0.7px] text-[#94887B] mb-[8px]">CÓDIGO DE INVITACIÓN</div>
        <input
          defaultValue={ACTIVACION.codigo}
          className="w-full rounded-[14px] border-[1.5px] border-[#EADFD0] bg-[#fff] px-[16px] py-[14px] text-[18px] font-bold tracking-[3px] text-[#3F362E] mb-[18px] font-fredoka"
        />

        <div className="text-[12px] font-bold tracking-[0.7px] text-[#94887B] mb-[8px]">EMAIL</div>
        <input
          defaultValue={ACTIVACION.email}
          type="email"
          className="w-full rounded-[14px] border-[1.5px] border-[#EADFD0] bg-[#fff] px-[16px] py-[14px] text-[15px] text-[#3F362E] mb-[18px]"
        />

        <div className="text-[12px] font-bold tracking-[0.7px] text-[#94887B] mb-[8px]">CREAR CONTRASEÑA</div>
        <input
          defaultValue={ACTIVACION.contrasena}
          type="password"
          className="w-full rounded-[14px] border-[1.5px] border-[#F2A78E] bg-[#fff] px-[16px] py-[14px] text-[15px] text-[#3F362E] mb-[18px]"
        />

        <label className="flex items-start gap-[12px] bg-[#FBF1D6] rounded-[14px] p-[14px_16px] mb-[24px] cursor-pointer">
          <span className="flex-none w-[24px] h-[24px] rounded-[8px] bg-[#5FB97E] flex items-center justify-center">
            <svg
              className="h-[15px] w-[15px]"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#fff"
              strokeWidth={3}
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <polyline points="20 6 9 17 4 12" />
            </svg>
          </span>
          <span className="text-[14px] text-[#8A7234] leading-[1.45]">
            Autorizo a la guardería a tomar y compartir fotos de mi hijo dentro de la app.
          </span>
        </label>

        <Link
          href="/familia-feed"
          className="block w-full py-[15px] text-center rounded-[15px] bg-[linear-gradient(180deg,#F4977E,#EE8164)] text-[16px] font-extrabold text-[#fff] shadow-[0_10px_22px_-8px_rgba(238,129,100,.7)]"
        >
          Activar mi cuenta
        </Link>

        <p className="mt-[22px] mb-0 text-center text-[14.5px] text-[#94887B]">
          ¿Ya tenés cuenta?{" "}
          <Link href="/login" className="font-extrabold text-[#C5503A]">
            Iniciar sesión
          </Link>
        </p>
      </div>
    </div>
  );
}
