# Portafolio — F. Lechuga (plantilla)

Landing page de portafolio personal construida en Next.js (App Router) + TypeScript + Tailwind CSS v4.

Concepto visual: estética de terminal financiera ("market terminal") aplicada a un portafolio de desarrolladora con background en finanzas cuantitativas. Incluye un ticker tape animado, panel de métricas tipo cotización, y datos presentados con tipografía monoespaciada.

## Cómo correrlo

Requisitos: Node.js 18.18 o superior.

```bash
npm install
npm run dev
```

Abre http://localhost:3000

## Estructura

```
app/
  layout.tsx        Metadata, fuentes, ThemeProvider
  page.tsx           Ensambla todas las secciones
  globals.css         Tokens de diseño (colores, tipografía, animaciones)
components/
  theme-provider.tsx  Contexto de modo claro/oscuro (persistido en localStorage)
  ticker-tape.tsx      Cinta animada de "stack tecnológico" en el header
  header.tsx           Navegación + toggle de tema
  hero.tsx              Headline principal + panel de métricas
  about.tsx              Sección "Sobre mí" + trayectoria
  projects.tsx            Casos de estudio / proyectos destacados
  skills.tsx                Stack técnico por categorías con nivel
  contact.tsx                 Formulario de contacto
  footer.tsx
```

## Personalizar contenido

Todo el contenido (textos, proyectos, skills, métricas, datos de contacto) está
en arrays simples al inicio de cada componente en `components/`. Edita esos
arrays directamente — no hay CMS ni fuente de datos externa.

- Nombre y título: `app/layout.tsx` (metadata) y `components/header.tsx` / `hero.tsx`
- Proyectos: array `PROJECTS` en `components/projects.tsx`
- Skills: array `STACK_GROUPS` en `components/skills.tsx`
- Trayectoria: array `CREDENTIALS` en `components/about.tsx`
- Símbolos del ticker: array `SYMBOLS` en `components/ticker-tape.tsx`
- Correo / redes: `components/contact.tsx`

El formulario de contacto actualmente solo muestra un estado de "enviado" en
el cliente (no envía correos). Para que funcione de verdad, conéctalo a un
servicio como Resend, Formspree, o una API route propia en `app/api/contact`.

## Fuentes tipográficas

Este entorno de desarrollo no tuvo acceso a Google Fonts, así que el proyecto
usa fuentes del sistema como fallback (`Source Serif 4` / Georgia para el
display, system-ui para el texto, monoespaciada del sistema para datos).

Para usar las fuentes originales del diseño (Fraunces + Inter + JetBrains
Mono vía `next/font/google`, que se auto-hospedan y no dependen de runtime),
sigue las instrucciones comentadas al final de `app/globals.css`. Es un
cambio de cinco minutos una vez que el proyecto tenga acceso a internet
normal (en tu máquina o en Vercel, por ejemplo, funciona sin configuración
adicional).

## Modo claro / oscuro

Se alterna con el botón de sol/luna en el header. La preferencia se guarda en
`localStorage` y respeta `prefers-color-scheme` en la primera carga.

## Deploy

Pensado para Vercel (cero configuración) pero corre en cualquier hosting que
soporte Next.js 16 / Node 18+.
