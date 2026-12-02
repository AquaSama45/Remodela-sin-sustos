---
title: Guía de Setup y Despliegue
project: Remodela sin sustos
version: 1.0.0
date: 2026-11-21
tags: [setup, despliegue, vercel, supabase, entorno]
---

# 🚀 Guía de Setup y Despliegue

## 1. Configuración de Entorno Local

### 1.1 Clonación e Instalación
```bash
git clone https://github.com/AquaSama45/Remodela-sin-sustos.git
cd Remodela-sin-sustos
npm install
```

### 1.2 Archivo de Entorno (`.env`)

Copiar `.env.example` a `.env` en la raíz del repositorio y completar cada valor
con las credenciales propias de Supabase y Resend. **El archivo `.env` nunca se
commitea**: está en `.gitignore`.

```bash
cp .env.example .env
```

```env
# Públicas: viajan al navegador, protegidas por RLS
VITE_SUPABASE_URL=https://<tu-project-ref>.supabase.co
VITE_SUPABASE_ANON_KEY=<publishable key del proyecto>

# Privadas: solo backend. Nunca con prefijo VITE_
SUPABASE_SECRET_KEY=<secret key del proyecto>
RESEND_API_KEY=<API key de Resend>
SEED_PASSWORD=<contraseña para los usuarios de prueba del seed>
CORREO_REDIRIGIR_A=<correo que recibe las notificaciones en desarrollo>
```

> Dónde se obtienen: la URL y la publishable key en Supabase → Settings → API Keys;
> la secret key en esa misma pantalla; la de Resend en su Dashboard → API Keys.
## 2. Scripts de Población y Pruebas Automáticas

El repositorio incluye scripts en NodeJS para poblar la base de datos y verificar la lógica de negocio de punta a punta:

### 2.1 Carga Inicial de Datos (Seed)
Crea las empresas, proyectos del caso ancla (Laureles, Sabaneta, Belén) y usuarios de prueba:
```bash
node scripts/seed.mjs
```

### 2.2 Prueba del Flujo de Cotización (UC1 a UC4)
Valida la creación de alcance, envío de cotizaciones estructuradas, comparación matricial y firma de acuerdo:
```bash
node scripts/flujo-cotizacion.mjs
```

### 2.3 Prueba del Flujo de Obra y Pagos (UC5 a UC8)
Valida reporte de avance, detección de sobrecosto, alerta y liberación de pagos por hitos:
```bash
node scripts/flujo-obra.mjs
```

### 2.4 Monitoreo de Salud de la API
```bash
node scripts/probar-api.mjs
```

---

## 3. Despliegue en Producción (Vercel)

El proyecto está configurado mediante `vercel.json` para desplegar el frontend de Vite y la API Express como Serverless Function:

```json
{
  "version": 2,
  "rewrites": [
    { "source": "/api/(.*)", "destination": "/api/index.js" },
    { "source": "/(.*)", "destination": "/index.html" }
  ]
}
```

### Pasos en Vercel:
1. Conectar el repositorio de GitHub `AquaSama45/Remodela-sin-sustos`.
2. Seleccionar el preset **Vite**.
3. Cargar las 5 variables de entorno requeridas:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`
   - `SUPABASE_SECRET_KEY` (Sensitive)
   - `RESEND_API_KEY` (Sensitive)
   - `CORREO_REDIRIGIR_A`
4. Ejecutar el Deploy.
5. Verificar salud en: `https://TU-DOMINIO.vercel.app/api/health` $\rightarrow$ `{"baseDatos":"ok"}`.
