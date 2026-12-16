---
title: "AgroControl ERP"
description: "Sistema Web ERP transaccional marca blanca para cosecha agrícola, gestión de cuadrillas, transporte y liquidaciones multiperíodo con tolerancia de cálculo $0 y despliegue local multi-PC."
year: 2026
status: "Producto Marca Blanca"
role: "Arquitectura de Sistema y Desarrollo Full-Stack"
tags: ["PHP 8.4", "CodeIgniter 4", "PostgreSQL 16 (3FN)", "Docker Compose", "Nginx", "Playwright E2E"]
---

## Problema Operativo
Las empresas contratistas de servicios agrícolas y recolección de fruta (arándanos, uvas, moras, frambuesas y cerezas) operaban con un flujo administrativo altamente vulnerable basado en hojas de cálculo Excel dispersas y anotaciones en papel en terreno:

- **Doble pesaje sin consolidación:** En jornadas de alta producción, un cosechador entrega bandejas múltiples veces al día en báscula; en Excel esto generaba filas duplicadas, sobreescrituras o errores en el cálculo diario.
- **Descuadres en anticipos y liquidaciones:** La falta de trazabilidad entre vales en efectivo, modalidades de pago (*Por Kilo*, *Por Día/Jornal*, *A Trato*) y boletas finales provocaba mermas financieras directas.
- **Riesgo de pérdida de datos y operación multi-PC:** Se necesitaba operar simultáneamente desde dos estaciones de oficina en red local (LAN) sin depender de servidores en la nube ni licencias recurrentes por usuario.

## Análisis y Levantamiento
Estructuré el dominio completo de la faena agrícola como un producto **marca blanca** reutilizable, centrado en tres ejes críticos:
1. **Punto único de verdad:** Unificar la captura de cosecha, el control de choferes/furgones (`choferes_jefes`) y la contabilidad de anticipos bajo una base relacional estricta.
2. **Segregación de funciones (RBAC):** Separar los permisos entre administración técnica (`ADMIN_TECNICO`), gestión operativa (`GESTOR_OPERATIVO`) y operación en terreno/báscula (`OPERARIO`).
3. **Verificación legal anti-fraude:** Emitir boletas de liquidación imprimibles con respaldo criptográfico para evitar adulteraciones.

## Solución de Ingeniería
Diseñé e implementé un ERP transaccional bajo arquitectura MVC estricta (`declare(strict_types=1);`) contenedorizado con Docker Compose:

- **Base de Datos PostgreSQL 16 (3FN):** Esquema normalizado con integridad referencial, aislamiento completo entre base operativa (`agricola_erp`) y base de pruebas (`agricola_erp_tests`), y bitácora inmutable de auditoría (`auditoria_logs`).
- **Motor Financiero (`PayrollEngine`):** Cálculo de liquidaciones semanales, quincenales o mensuales con descuento automático de anticipos y tolerancia financiera $0 verificada contra planillas oficiales.
- **Acumulación Automática de Kilos:** Capacidad de registrar pesajes sucesivos de un mismo trabajador en la misma fecha y predio, sumando automáticamente los kilos y recalculando el líquido en tiempo real.
- **Seguridad e Identidad:** Validación algorítmica de RUT chileno (Módulo 11), hashing Bcrypt/Argon2id, protección CSRF, cabeceras OWASP y boletas con código QR firmado mediante token HMAC-SHA256 con ofuscación de PII en vista pública.
- **Ingesta Masiva (`PlanillaParser`):** Importador transaccional multi-hoja para archivos `.xlsx` y `.csv` mediante `PhpSpreadsheet`.

## Despliegue y Calidad
- **Infraestructura LAN Multi-PC:** Contenedores Nginx 1.25 + PHP 8.4-FPM + PostgreSQL 16 ejecutándose en el equipo servidor (`localhost:8080`), accesibles desde estaciones clientes en la misma red local sin instalar dependencias adicionales.
- **Pruebas y SLA:** Validación automatizada con PHPUnit, pruebas End-to-End en Playwright y pruebas de carga con JMeter.

## Stack Técnico
- **Backend:** PHP 8.4-FPM, CodeIgniter 4, PhpSpreadsheet.
- **Base de Datos:** PostgreSQL 16 (Tercera Forma Normal).
- **Infraestructura:** Docker, Docker Compose, Nginx Alpine.
- **Calidad & Seguridad:** Playwright E2E, PHPUnit, Apache JMeter, HMAC-SHA256, Bcrypt/Argon2id.
