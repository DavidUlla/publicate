
# PublicateV1 — Paso 1: Login, Registro y Home básico

Primer módulo del prototipo. Solo frontend, datos mock, sin backend ni base de datos. Mobile-first (pensado para Capacitor/Android), pero funcional también en navegador. Vite + React SPA clásico (build genera `dist/index.html` físico). Sin referencias a "Lovable" en el código.

## Identidad visual (se mantendrá en todas las versiones)

- **Marca visible:** Publicate
- **Identificador interno:** PublicateV1
- **Paleta:** Azul claro amigable (#3B82F6 como primario) + blanco como base, grises suaves para texto secundario.
- **Estilo:** Limpio, redondeado, mucho aire, look amigable tipo app de servicios.
- **Tipografía:** Sans-serif moderna (Inter), títulos en peso 600/700, cuerpo en 400/500.
- **Layout mobile-first:** Contenedor centrado con ancho máximo tipo móvil (~430px) incluso en desktop, para mantener la sensación de app.

## Pantallas incluidas en este paso

### 1. Splash / Bienvenida (`/`)
- Logo "Publicate" centrado sobre fondo azul/blanco.
- Subtítulo corto: "Conectá con profesionales de tu zona".
- Botones: "Iniciar sesión" y "Crear cuenta".
- Footer pequeño con `PublicateV1`.

### 2. Login (`/login`)
- Campos: email y contraseña.
- Validación contra lista de usuarios mock predefinidos.
- Mensaje de error si no coincide.
- Link "¿No tenés cuenta? Registrate".
- Al iniciar sesión correcta → redirige a Home.

**Usuarios mock incluidos:**
- `cliente@publicate.app` / `123456` → tipo Cliente
- `pro@publicate.app` / `123456` → tipo Profesional (rubro: Electricista)
- `premium@publicate.app` / `123456` → tipo Profesional Premium (rubro: Pintor)

### 3. Registro (`/registro`)
Flujo en dos pasos dentro de la misma pantalla:
- **Paso A:** Selección de tipo de perfil (tarjetas grandes): "Soy Cliente" o "Soy Profesional".
- **Paso B - Cliente:** nombre, email, teléfono, contraseña.
- **Paso B - Profesional:** nombre, email, teléfono, contraseña, oficio/rubro (select con opciones mock: Pintor, Electricista, Carpintero, Profesor particular, Paseador de perros, Maquillador), radio de atención (slider en km).
- Al confirmar → guarda usuario en estado local + localStorage y redirige a Home.

### 4. Home básico (`/home`)
- Header con saludo ("Hola, {nombre}") y avatar/inicial + botón cerrar sesión.
- Si es **Cliente:** título "¿Qué necesitás hoy?" + grilla de categorías (mock: las 6 mismas del registro) con ícono y nombre. Tap por ahora solo muestra un toast "Próximamente" (se desarrollará en pasos siguientes).
- Si es **Profesional:** título "Tu actividad" + tarjetas placeholder ("Solicitudes disponibles", "Mi bandeja", "Mi perfil") con toast "Próximamente".
- Bottom nav fijo con 4 íconos (Inicio, Solicitudes, Mensajes, Perfil) — solo Inicio activo en este paso.

## Estructura técnica

```
src/
  pages/
    Splash.tsx
    Login.tsx
    Register.tsx
    Home.tsx
  components/
    BrandLogo.tsx
    MobileShell.tsx        (contenedor mobile centrado)
    BottomNav.tsx
    CategoryCard.tsx
  data/
    mockUsers.ts           (usuarios predefinidos)
    mockCategories.ts      (rubros/categorías)
  context/
    AuthContext.tsx        (sesión mock + localStorage)
  lib/
    constants.ts           (APP_NAME = "Publicate", APP_VERSION = "PublicateV1")
```

- Rutas en `App.tsx`: `/`, `/login`, `/registro`, `/home`, `*` (NotFound).
- Rutas protegidas: `/home` redirige a `/login` si no hay sesión.
- Persistencia de sesión en `localStorage` (clave `publicate_session`).
- Diseño 100% con Tailwind + tokens del design system actualizados a la paleta azul/blanco en `index.css` y `tailwind.config.ts`.
- Sin dependencias nuevas (se usa lo ya disponible: react-router-dom, shadcn/ui, lucide-react, sonner para toasts).

## Preparado para el siguiente paso

- `AuthContext` ya distingue tipo de usuario (cliente / profesional / profesional premium), listo para mostrar vistas distintas en próximos módulos.
- `mockCategories.ts` centralizado para reutilizar al crear el módulo de Solicitudes.
- `BottomNav` con slots ya listos para activar Solicitudes, Mensajes y Perfil en próximos pasos.
- `MobileShell` reutilizable para mantener consistencia mobile en todas las próximas pantallas.

## Informe de cierre del Paso 1 (se entregará al finalizar)

Incluirá:
- Qué se agregó en PublicateV1.
- Lista de archivos creados/modificados.
- Tecnologías usadas (Vite, React, TypeScript, React Router, Tailwind, shadcn/ui, lucide-react).
- Componentes y pantallas nuevas.
- Qué quedó preparado para PublicateV2.

## Limpieza adicional

- Se eliminarán/renombrarán referencias a "lovable" del `index.html`, `package.json` (name interno → `publicatev1`) y comentarios.
- No se tocarán configuraciones de build/infra que no sean necesarias.

Al aprobar este plan implementaré únicamente PublicateV1 y esperaré tu visto bueno antes de avanzar al Paso 2.
