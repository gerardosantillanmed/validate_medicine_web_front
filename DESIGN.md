---
name: "MediControl — Soft UI Clínico"
description: "Sistema de diseño neumórfico moderno y luminoso para la gestión clínica de medicamentos, interacciones farmacológicas y control de usuarios."
---

## Overview

**MediControl** combina la precisión clínica con una estética **Neumórfica / Soft UI moderna**, diseñada para médicos, farmacéuticos, administradores y pacientes que gestionan inventarios farmacológicos e interacciones en entornos web y móviles. La interfaz transmite **calma, claridad y control** mediante superficies en blanco-hielo suspendidas sobre un lienzo gris-lavanda suave, esquinas generosamente redondeadas (20–24px) y una barra lateral índigo-morada profunda que ancla la navegación.

---

## Colors

La paleta preserva los colores exactos de marca de MediControl junto con escalas tonales accesibles (WCAG AA ≥ 4.5:1) para textos, contenedores y estados clínicos.

- **Índigo de Marca (`brand-indigo`, `brand-indigo-deep`):** Degradado estructural de la barra lateral (`#6D4AFF` a `#5B3CE0`) y elemento activo en panel más oscuro (`indigo-deep-30`).
- **Menta Seguro (`brand-mint`):** Estados seguros/activos, adherencia positiva y botones principales en forma de píldora con degradado menta.
- **Rosa Coral (`brand-coral`):** Alertas críticas, interacciones graves, barras de progreso y gráficas de área principales.
- **Amarillo Advertencia (`brand-yellow`):** Alertas moderadas, stock por vencer y serie secundaria en gráficas de barras.
- **Lila Secundario (`brand-lilac`):** Datos secundarios, gráficas de dona de tratamientos y categorías clínicas.
- **Superficies Soft UI:** Fondo principal gris-lavanda (`#F4F5FB`) con tarjetas en blanco-hielo (`#FDFCFF`) y sombras difusas.

```yaml
colors:
  brand-indigo: "#6D4AFF"
  brand-indigo-deep: "#5B3CE0"
  brand-mint: "#3DCB9A"
  brand-coral: "#F0668F"
  brand-yellow: "#F2D03B"
  brand-lilac: "#B77CF0"
  canvas-lavender: "#F4F5FB"
  surface-ice: "#FDFCFF"
  primary-10: "#1B0063"
  primary-40: "#5D36EF"
  primary-90: "#E5DEFF"
  primary-95: "#F4EEFF"
  indigo-deep-30: "#441ACA"
  indigo-deep-40: "#5D3EE2"
  secondary-10: "#002115"
  secondary-40: "#006C4E"
  secondary-60: "#00A578"
  secondary-70: "#2EC191"
  secondary-95: "#BDFFDF"
  tertiary-10: "#3F0019"
  tertiary-40: "#A92F59"
  tertiary-60: "#EB628B"
  tertiary-95: "#FFECEF"
  warning-10: "#221B00"
  warning-40: "#6F5D00"
  warning-95: "#FFF0C2"
  lilac-20: "#490080"
  lilac-95: "#FAECFF"
  neutral-90: "#E1E2E8"
  neutral-95: "#EFF0F6"
  light:
    primary: "#5D36EF"
    on-primary: "#FFFFFF"
    primary-container: "#E5DEFF"
    on-primary-container: "#1B0063"
    secondary: "#006C4E"
    on-secondary: "#FFFFFF"
    secondary-container: "#BDFFDF"
    on-secondary-container: "#002115"
    tertiary: "#A92F59"
    on-tertiary: "#FFFFFF"
    tertiary-container: "#FFECEF"
    on-tertiary-container: "#3F0019"
    error: "#BA1A1A"
    on-error: "#FFFFFF"
    error-container: "#FFEDEA"
    on-error-container: "#410002"
    surface: "#F4F5FB"
    on-surface: "#1C1A29"
    surface-variant: "#EFF0F6"
    on-surface-variant: "#484556"
    outline: "#797588"
    outline-variant: "#E1E2E8"
```

---

## Typography

Se emplea **Poppins** para encabezados, cifras KPI y etiquetas destacadas, acompañada de **Lato** para texto funcional, tablas y formularios de alta legibilidad, y **Spline Sans Mono** para dosis, códigos y métricas tabulares (`tabular-nums`).

```yaml
typography:
  display-lg:
    fontFamily: "Poppins"
    fontSize: 36px
    fontWeight: 700
    lineHeight: 44px
    letterSpacing: -0.5px
  display-lg-mobile:
    fontFamily: "Poppins"
    fontSize: 28px
    fontWeight: 700
    lineHeight: 34px
    letterSpacing: -0.25px
  headline-lg:
    fontFamily: "Poppins"
    fontSize: 24px
    fontWeight: 700
    lineHeight: 32px
    letterSpacing: -0.25px
  headline-lg-mobile:
    fontFamily: "Poppins"
    fontSize: 20px
    fontWeight: 700
    lineHeight: 28px
    letterSpacing: -0.2px
  headline-md:
    fontFamily: "Poppins"
    fontSize: 18px
    fontWeight: 600
    lineHeight: 26px
    letterSpacing: 0px
  title-md:
    fontFamily: "Poppins"
    fontSize: 15px
    fontWeight: 600
    lineHeight: 22px
    letterSpacing: 0px
  body-md:
    fontFamily: "Lato"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0px
  body-sm:
    fontFamily: "Lato"
    fontSize: 12px
    fontWeight: 400
    lineHeight: 18px
    letterSpacing: 0.1px
  label-lg:
    fontFamily: "Poppins"
    fontSize: 13px
    fontWeight: 600
    lineHeight: 18px
    letterSpacing: 0.2px
  label-sm:
    fontFamily: "Poppins"
    fontSize: 11px
    fontWeight: 600
    lineHeight: 14px
    letterSpacing: 0.8px
  mono-md:
    fontFamily: "Spline Sans Mono"
    fontSize: 13px
    fontWeight: 500
    lineHeight: 18px
    letterSpacing: 0px
```

---

## Layout & Spacing

- **Web (1440px):** Barra lateral fija de `260px` a la izquierda con degradado morado/índigo; área de contenido fluida sobre `#F4F5FB` con padding de `24px–32px` y rejilla de 12 columnas con `gap` de `24px`.
- **Móvil (390px):** Columna única fluida con márgenes laterales de `16px`, carrusel horizontal para KPIs, tarjetas de ancho completo, barra de navegación inferior fija de 5 ítems (`min-h-[44px]` en todos los objetivos táctiles) y botón flotante circular `+`.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section: 40px
  page-margin: 24px
```

---

## Elevation & Depth

El estilo **Neumórfico / Soft UI** sustituye los bordes gruesos por sombras suaves, difusas y tintadas en frío (`rgba(91, 60, 224, 0.08)` y reflejos superiores blancos `#FFFFFF`), creando la sensación de tarjetas en blanco-hielo ligeramente elevadas sobre el lienzo gris-lavanda. Se prohíbe el desenfoque de fondo (`backdrop-blur`) sobre contenido denso o tablas; las tarjetas mantienen opacidad sólida.

---

## Shapes

Esquinas generosamente redondeadas en tarjetas (`20px–24px`), botones principales en forma de píldora (`9999px`), botones de acción circulares (`9999px`) e inputs suaves (`16px`).

```yaml
rounded:
  sm: 8px
  DEFAULT: 16px
  md: 20px
  lg: 24px
  xl: 28px
  full: 9999px
```

---

## Motion & Micro-interaction

Transiciones suaves y orgánicas usando únicamente `transform`, `opacity` y color.

```yaml
motion:
  state-change:
    duration: 150ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 240ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  surface-exit:
    duration: 160ms
    delay: 0ms
    timingFunction: cubic-bezier(0.3, 0, 1, 1)
```

---

## Voice & Content Strategy

- **Idioma y tono:** Todo el contenido en **español**. Tono profesional, cercano, claro y tranquilizador (*"Tu salud, bajo control"*).
- **Mayúsculas y etiquetas:** Etiquetas de categoría o estado en MAYÚSCULAS pequeñas (`label-sm` con `uppercase tracking-wider`). Títulos en negrita con estilo oración.
- **Datos clínicos realistas:** Nombres reales de medicamentos (`Paracetamol 500 mg`, `Ibuprofeno 400 mg`, `Amoxicilina 500 mg`, `Warfarina 5 mg`, `Aspirina 100 mg`, `Losartán 50 mg`), principios activos, dosis exactas y fechas en formato `DD/MM/AAAA`.
- **Acciones:** Verbos directos (`Iniciar sesión`, `Verificar interacción`, `Agregar medicamento`, `Guardar cambios`).

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Chip** → `@components/chip.html` — `chip-action`, `chip-input`, `chip-with-icon`
- **Input Field** → `@components/input-field.html` — `input-field-text`, `input-field-icon`
- **Table** → `@components/table.html` — `table-standard`, `table-interactive`, `table-selectable`
