---
title: "Al Tiro POS"
description: "Sistema de Punto de Venta (POS) de alto rendimiento para comercio minorista con checkout 100% por teclado, aritmética financiera exacta, Kardex inmutable y arqueo de caja auditado."
year: 2026
status: "Completado / Docker Ready"
role: "Diseño UX/UI y Desarrollo Full-Stack"
tags: ["Next.js 14", "TypeScript", "Prisma ORM", "Decimal.js", "Vitest", "Playwright"]
---

## Problema Operativo
En minimarkets, almacenes y botillerías, cada segundo frente a la caja impacta directamente la fila y la experiencia de compra. Las soluciones genéricas suelen presentar tres problemas críticos:
- **Dependencia excesiva del ratón:** Obligan al cajero a hacer múltiples clics para buscar productos, cobrar o calcular vuelto.
- **Errores de precisión y descuadres de caja:** Cálculos con punto flotante estándar o cierres de turno manuales sin cuadratura entre efectivo teórico y conteo físico.
- **Desincronización de inventario:** Ventas que no descuentan stock de forma atómica ni dejan registro auditable de movimientos.

## Enfoque de Diseño y Arquitectura
El objetivo fue construir un terminal de venta rápida (*Fast Checkout*) con fricción cognitiva mínima para el cajero y fiabilidad transaccional estricta (ACID) en el backend:

- **Operación 100% sin ratón:** Flujo completo guiado por atajos de teclado (`ALT+1` a `ALT+7`, `Ctrl+Enter`, `ESC`) y compatibilidad nativa con lectores de código de barras USB/Bluetooth en modo emulador de teclado.
- **Cobro en efectivo adaptado a Chile:** Selector instantáneo de billetes chilenos (`Exacto`, `$1.000`, `$2.000`, `$5.000`, `$10.000`, `$20.000`) y calculadora modal de vuelto en tiempo real.

## Solución de Ingeniería
- **Terminal de Venta y Hold Cart:** Carrito de alto rendimiento con capacidad de suspender ventas en espera (*Hold Cart*) y recuperarlas instantáneamente sin perder el ritmo de atención.
- **Integridad Financiera y Kardex Auditado:** Uso de `decimal.js` para evitar errores de redondeo en montos, descuentos e IVA (19%), junto a transacciones Prisma ORM que descuentan stock físico y registran cada movimiento en un Kardex inmutable.
- **Arqueo y Cierre de Turno (`/cashup`):** Control de apertura con fondo inicial en gaveta y cuadratura auditada entre efectivo teórico del sistema y conteo físico real.
- **Reportes Financieros (`/reports`):** Indicadores de ventas del día, márgenes y desglose tributario en tiempo real.

## Verificación (Zero-Defect Gate)
El sistema cuenta con doble capa de pruebas automatizadas y despliegue en un solo comando mediante Docker Compose:
- **Pruebas Unitarias de Dominio (Vitest):** Validación de reglas de negocio en `CartService`, `CashUpService` y `CheckoutService`.
- **Pruebas End-to-End (Playwright):** Flujos completos de autenticación, arqueo, inventario, clientes, terminal POS y reportes.

## Stack Técnico
- **Frontend & Full-Stack:** Next.js 14 (App Router), React 18, TypeScript, Tailwind CSS.
- **Persistencia & Precisión:** Prisma ORM, SQLite/PostgreSQL, Decimal.js.
- **Testing & Despliegue:** Vitest, Playwright, Docker & Docker Compose.
