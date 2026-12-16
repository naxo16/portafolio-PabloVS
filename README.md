# Portafolio Web — Pablo Valdés (`naxo16` / `naxoresuelve`)

Sitio web oficial y portafolio profesional de **Pablo Valdés** (Backend Developer Junior / Analista Programador). Orientado a mostrar casos de estudio reales, arquitectura backend y criterio de ingeniería en la **búsqueda activa de empleo formal** (Python, FastAPI, PostgreSQL).

## Características

- Sitio estático Astro con **Lighthouse 100/100** en Performance, Accessibility, Best Practices y SEO.
- Diseño de baja carga cognitiva bajo la regla cromática **60-30-10** (Blanco, Negro, Morado).
- Widget de accesibilidad WCAG (lectura en voz alta, alto contraste, reducción de movimiento, tipografía legible).
- Casos de estudio documentados desde la problemática operativa hasta la arquitectura e implementación.
- Preparado para despliegue en Cloudflare Pages / Workers.

## Stack Tecnológico

- **Framework:** Astro 7 (Static Output)
- **Lenguaje:** TypeScript
- **Estilos:** Tailwind CSS v4
- **Pruebas:** Node Test Runner (`tests/integration.test.mjs`)

## Estructura del Proyecto

```text
src/
├── components/   # Header, Footer, Accessibility
├── content/      # Casos de estudio en Markdown (casos-estudio)
├── layouts/      # Layout.astro
├── pages/        # Rutas estáticas (index, casos, metodologia, career)
└── styles/       # global.css (tokens 60-30-10)

public/           # CV PDF, favicon, robots.txt
tests/            # Pruebas de integración sobre dist/
```

## Desarrollo

```bash
npm install      # Instalar dependencias
npm run dev      # Servidor local (http://localhost:4321)
npm run build    # Compilar sitio estático en dist/
npm test         # Ejecutar pruebas de integración
```
