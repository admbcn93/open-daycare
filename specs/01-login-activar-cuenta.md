# SPEC 01 — Pantallas de login y activar-cuenta

> **Status:** Implemented
> **Depends on:** None
> **Date:** 2026-12-15
> **Objective:** Implementar las pantallas de login y activar-cuenta (references/pantallas/login.dc.html y references/pantallas/activar-cuenta.dc.html) en la app Next.js como rutas /login y /activar-cuenta.

## Why this spec exists

El repo ya implementa pantallas como páginas de App Router (p. ej. `/` con `app/page.tsx` y `/ninos/[id]` con `app/ninos/[id]/page.tsx`), con componentes en `components/<área>/` y estilos en Tailwind arbitrarios. Las referencias `.dc.html` son solo de diseño; este spec porta las dos pantallas que tienen diseño definido (login y activar-cuenta) al código de la app.

## Scope

**In:**

- Ruta `/login` con la pantalla de login: panel hero (gradiente, logo OpenDayCare, titular "El día de cada niño, compartido con su familia.", nota "🌿 Guardería Sala Soles") y formulario (INGRESO COMO con botones Personal/Familia, EMAIL, CONTRASEÑA, "¿Olvidaste tu contraseña?" sin acción, botón "Iniciar sesión", y "¿Te invitó la guardería? Activá tu cuenta").
- Ruta `/activar-cuenta` con la pantalla de activación: icono de bienvenida, titular "Bienvenida a OpenDayCare", fila de invitación (avatar "M", "Te invitaron a seguir a" / "Mateo · Sala Soles"), CÓDIGO DE INVITACIÓN (valor `7K4P9`), EMAIL (valor `lucia.fernandez@gmail.com`), CREAR CONTRASEÑA (valor `contraseña`), label de consentimiento estático, botón "Activar mi cuenta" y "¿Ya tenés cuenta? Iniciar sesión".
- Componentes `components/auth/LoginForm.tsx` (con estado de rol) y `components/auth/ActivaCuenta.tsx`.
- Interacción del login definida por el .dc.html: los botones Personal/Familia cambian el rol, actualizan el email por defecto y el estilo del botón seleccionado; el botón "Iniciar sesión" apunta a `/` en modo staff y a `/familia-feed` en modo familia.
- Enlaces cruzados: login → `/activar-cuenta`; activar-cuenta → `/login`.
- Ambas pantallas dentro del layout común con Sidebar.

**Out of scope (for future specs):**

- Ruta `/familia-feed` (destino del botón "Iniciar sesión" en modo Familia y del botón "Activar mi cuenta").
- Lógica de autenticación: validación de email/contraseña, sesión, envío de formularios.
- Los archivos `.dc.html` en `pantallas/` y `references/pantallas/`.
- Las demás pantallas.

**Files:** `app/login/page.tsx`, `app/activar-cuenta/page.tsx`, `components/auth/LoginForm.tsx`, `components/auth/ActivaCuenta.tsx`.

## Data model

Esta feature no introduce nuevas estructuras de datos. Los valores de referencia se definen como constantes locales en los componentes:

```js
// Login: email por defecto según el rol
const DEFAULT_EMAIL = {
  staff: "caro@opendaycare.com",
  parent: "lucia.fernandez@gmail.com",
};

// Activar-cuenta: valores fijos
const ACTIVACION = {
  codigo: "7K4P9",
  email: "lucia.fernandez@gmail.com",
  contrasena: "contraseña",
};
```

## Implementation plan

First executable step: create `app/login/page.tsx`. Last executable step: create `components/auth/ActivaCuenta.tsx`.

1. Create `app/login/page.tsx` (server component) with the common app layout (Sidebar + main content area) and mount `LoginForm`.
2. Create `components/auth/LoginForm.tsx` ("use client") implementing the login screen and its interactions (role state, per-role email and button styles, link targets).
3. Create `app/activar-cuenta/page.tsx` (server component) with the common app layout and mount `ActivaCuenta`.
4. Create `components/auth/ActivaCuenta.tsx` implementing the activation screen (valores fijos, label de consentimiento estático, enlaces).

## Acceptance criteria

- [ ] The route `/login` renders the login design (two-column layout: hero panel + form panel) with the default role "Personal" (staff) selected.
- [ ] Clicking the "Familia" button gives it the selected style (background #FBE3D8, border #F2937A, color #D9583C) and the EMAIL input shows `lucia.fernandez@gmail.com`.
- [ ] Clicking "Personal" after "Familia" restores the staff style and the email `caro@opendaycare.com`.
- [ ] The "Iniciar sesión" link points to `/` when the role is staff and to `/familia-feed` when the role is parent.
- [ ] The "¿Te invitó la guardería? Activá tu cuenta" link points to `/activar-cuenta`.
- [ ] "¿Olvidaste tu contraseña?" is a span with no link.
- [ ] The route `/activar-cuenta` renders the activation design with the fixed values (código `7K4P9`, email `lucia.fernandez@gmail.com`, contraseña `contraseña`) and the static consent label.
- [ ] The "Activar mi cuenta" link points to `/familia-feed`.
- [ ] The "Iniciar sesión" link in activar-cuenta points to `/login`.
- [ ] Both pages include the Sidebar.

## Decisions

- **Yes:** Target the Next.js App Router with React + Tailwind. Justification: the repo already implements screens this way; the .dc.html files are design references only.
- **No:** Serve the .dc.html files as static screens. Justification: they require the support.js runtime and are not part of the Next app.
- **Yes:** Routes `/login` and `/activar-cuenta`. Justification: the Sidebar already links to `/login`; the .dc.html cross-links use the same names without extension.
- **No:** /familia-feed in this spec. Justification: the login's "Iniciar sesión" in Familia mode and the activar-cuenta's "Activar mi cuenta" link to /familia-feed; that route has no page yet; deferred to another spec.
- **Yes:** Replicate the login role interaction (client component with useState). Justification: the .dc.html defines state (role, email) and pickStaff/pickParent; the port must preserve it.
- **No:** Editable EMAIL input in login. Justification: the .dc.html does not bind input events; the email is set by the role selection.
- **No:** Operable consent checkbox in activar-cuenta. Justification: the .dc.html activar-cuenta has no script; the label is static.
- **No:** Editable fields in activar-cuenta. Justification: the .dc.html activar-cuenta has no script; values are static (code, email, contraseña).
- **Yes:** Use the app's existing background (#F6ECDF) instead of the design's #FBF4EC. Justification: consistency with the rest of the implemented screens (globals.css).
- **Yes:** Reuse the fonts already configured in `app/layout.tsx` (Fredoka, Nunito via next/font) and the existing `.font-fredoka` utility class. Justification: no new font loading is needed.
- **Yes:** Translate the inline styles of the .dc.html to Tailwind arbitrary-value classes using the design tokens already used in the repo (#3F362E, #94887B, #C5503A, #D9583C, #F2937A, #F4977E, #EE8164, #FBE3D8, #EADFD0, #6E6359, #FBF1D6, #F2A78E, #5FB97E, #A9D9E8, #1F7A93).

## Risks

| Ruta /familia-feed inexistente | Los enlaces "Iniciar sesión" (modo Familia) y "Activar mi cuenta" llevan a /familia-feed, que no existe; al navegar dan 404. | Crear /familia-feed en otra spec, o aceptar el destino aspiracional. |
| Diferencia de fondo entre el diseño (#FBF4EC) y la app (#F6ECDF) | El port puede introducir inconsistencia visual con los demás screens. | Se decide usar #F6ECDF (decisión anterior). |

## What is **not** in this spec

- Ruta /familia-feed.
- Lógica de autenticación (validación, sesión).
- Modificación de los archivos .dc.html.
- Las demás pantallas.
