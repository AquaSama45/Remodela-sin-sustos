# Manual Técnico — Remodela sin sustos

**Proyecto:** Remodela sin sustos — Obra Clara S.A.S.
**Alcance:** Arquitectura, despliegue y mantenimiento del MVP consolidado
**Versión:** 1.0 (entrega final — tag `v1.0-MVP-Final`, commit `854ce02`)
**Repositorio:** https://github.com/AquaSama45/Remodela-sin-sustos
**Autores:** Johan Emmanuel David Garcés (202410243) · Juan Esteban Acevedo Patiño (202420016)

---

## 1. Requisitos de entorno

| Componente | Versión | Uso |
| --- | --- | --- |
| Node.js | **20.19+** | Frontend (Vite 8), API Express, scripts |
| npm | incluido con Node | Dependencias y build |
| Supabase | proyecto con PostgreSQL 15+ | BaaS: base de datos, Auth y RLS |
| Cuenta Resend | gratuita | Correo asíncrono de la cola de notificaciones |
| Vercel | cuenta gratuita | Despliegue de SPA + API serverless |
| Compilador C++17 + GNU Make | g++ 9+ | Núcleo de consola del Sprint 1 (`sprint1-cpp/`) |

> Vite 8 exige Node 20.19 o superior. Con Node 18 el `npm run dev` falla al
> arrancar. El núcleo de consola es independiente: compila y corre sin Node, sin
> Supabase y sin Internet.

## 2. Configuración y ejecución desde cero

### 2.1 Clonar e instalar

```bash
git clone https://github.com/AquaSama45/Remodela-sin-sustos.git
cd Remodela-sin-sustos
npm install
```

### 2.2 Variables de entorno

Copiar `.env.example` a `.env` en la raíz. **El `.env` nunca se commitea** (está
en `.gitignore`). La documentación de despliegue dice *qué variable* se
necesita, nunca *cuál es su valor*.

| Variable | Tipo | Dónde se obtiene |
| --- | --- | --- |
| `VITE_SUPABASE_URL` | pública (viaja al navegador, protege RLS) | Supabase → Settings → API Keys |
| `VITE_SUPABASE_ANON_KEY` | pública | Supabase → Settings → API Keys |
| `SUPABASE_SECRET_KEY` | privada (solo backend) | Supabase → Settings → API Keys |
| `RESEND_API_KEY` | privada | Dashboard de Resend → API Keys |
| `SEED_PASSWORD` | privada | La define el equipo para los usuarios de prueba |
| `CORREO_REDIRIGIR_A` | privada | Correo que recibe las notificaciones en desarrollo |

Opcionales, con valor por defecto en el código: `API_PORT` (3001),
`API_URL` (se arma con `API_PORT`) y `CORREO_REMITENTE`
(`onboarding@resend.dev`).

> El prefijo `VITE_` publica la variable en el bundle del navegador. Ninguna
> clave secreta puede llevarlo. El backend lee la URL del proyecto desde
> `VITE_SUPABASE_URL`: la URL es pública, la que nunca sale del servidor es
> `SUPABASE_SECRET_KEY`.

### 2.3 Migraciones (aplicar en orden)

```bash
# Con la CLI de Supabase (supabase db push) o el editor SQL del proyecto:
supabase/migrations/20261119001913_esquema.sql                     # 001: esquema base (13 tablas)
supabase/migrations/20261120031942_rls.sql                         # 002: RLS y permisos por rol (RNF-03)
supabase/migrations/20261120174452_reglas_cotizacion_acuerdo.sql   # 003: reglas UC1–UC4
supabase/migrations/20261120181749_reglas_avance_pagos_cambios.sql # 004: reglas UC5–UC9
```

El orden es obligatorio: cada migración depende de los objetos de la anterior.
Nunca se edita una migración ya aplicada; los cambios entran en una nueva.

### 2.4 Seed y ejecución local

```bash
node --env-file=.env scripts/seed.mjs   # datos del caso ancla (Laureles, Sabaneta, Belén)
npm run dev:api                         # API local en el puerto 3001
npm run dev                             # frontend Vite
```

> `npm run dev:api` equivale a `node --watch --env-file=.env server/dev.js`.
> Ejecutar `node server/dev.js` a secas arranca el proceso **sin variables de
> entorno** y la API responde errores de conexión a la base. Lo mismo aplica a
> todos los scripts de `scripts/`: todos necesitan `--env-file=.env`.

El seed es idempotente: si el usuario ya existe, actualiza su contraseña, su rol
y la confirmación de correo en lugar de fallar en silencio.

### 2.5 Verificación

```bash
curl http://localhost:3001/api/health            # → {"estado":"ok","baseDatos":"ok", ...}  (RNF-04)
node --env-file=.env scripts/probar-api.mjs diana.cardona@obraclara.test /proyectos
node --env-file=.env scripts/flujo-cotizacion.mjs   # UC1–UC4: alcance → cotizar → comparar → acuerdo
node --env-file=.env scripts/flujo-obra.mjs         # UC5–UC8: avance → desviación → hitos → pagos
```

`probar-api.mjs` exige el correo del usuario como primer argumento; la ruta
(`/me` por defecto) y el método son opcionales. Inicia sesión con
`SEED_PASSWORD` y llama la API con el JWT de ese usuario, de modo que la
respuesta refleja lo que ese rol puede ver bajo RLS.

## 3. Núcleo de consola del Sprint 1 (`sprint1-cpp/`)

Materializa el diagrama de clases (Figuras 4a–4g del documento) en cuatro capas
con dependencia siempre hacia adentro: la UI conoce al control, el control
conoce al dominio, el dominio no conoce a nadie.

```bash
cd sprint1-cpp
make                # compila con g++ -std=c++17 -Wall -Wextra en build/remodela
./build/remodela    # o, equivalente: make run
make clean          # borra objetos y binario
```

Estructura: `src/ui/` (`<<boundary>>`), `src/control/` (`<<control>>`),
`src/dominio/` (`<<entity>>`) y `src/persistencia/` (`<<repository>>`). El menú
cubre UC1 a UC5 y UC8. La persistencia es en memoria
(`Repositorio*Memoria`): al cerrar el programa los datos se pierden, por diseño.

**Comprobaciones de separación de capas** (ambas deben seguir dando lo mismo
después de cualquier cambio):

```bash
grep -r iostream src/dominio/                 # no devuelve nada: el dominio no imprime
grep -rn "catch (const ReglaDeNegocio" src/   # una sola línea, en src/ui/menus.cpp
```

El dominio lanza `ReglaDeNegocio`; solo la frontera la captura y la traduce a
lenguaje de negocio. Si el primer comando empieza a devolver resultados o el
segundo devuelve más de una línea, la separación de capas se rompió.

## 4. Estructura de persistencia

Las 13 tablas del esquema y su correspondencia con las clases del dominio. Las
reglas viven en la base mediante checks, triggers e índices únicos parciales,
imposibles de saltar desde el cliente:

| Tabla | Clase del modelo | Reglas notables |
| --- | --- | --- |
| `empresas` | Empresa (RF-10, UC6) | `umbral_desviacion` parametrizable (0–100) |
| `clientes` | Cliente | Dueño del inmueble (precondición UC1, UC7) |
| `contratistas` | Contratista | Emite cotizaciones (UC2) y reporta avance (UC5) |
| `perfiles` | Usuario y subclases (RNF-03) | Se crea por trigger al registrar en Auth; rol desde `app_metadata` |
| `proyectos` | Proyecto (UC1) | Estados `PLANIFICACION → COTIZACION → EN_EJECUCION → PAUSADO → FINALIZADO` |
| `proyecto_contratistas` | Asociación Proyecto–Contratista | Precondición de UC2 |
| `alcances` | Alcance (RF-01, RF-02, UC1) | Un alcance oficial único por proyecto; ambientes en `jsonb` |
| `cotizaciones` | Cotizacion (RF-03, UC2) | `total` calculado (`generated always`); exclusiones obligatorias; único por proyecto, contratista y versión |
| `acuerdos_formales` | AcuerdoFormal (RF-05, UC4) | Índice único parcial `acuerdo_vigente_unico`: un acuerdo vigente por proyecto |
| `hitos_de_pago` | HitoDePago (RF-08, UC8) | Pago completo exige monto y fecha; monto distinto exige justificación |
| `reportes_avance` | ReporteAvance (RF-07, RF-09, UC5) | La desviación la calcula el sistema, no el usuario |
| `historial_cambios` | HistorialCambio (RF-06, UC9) | Solo INSERT (RNF-02: retención ≥ 5 años) |
| `notificaciones` | Cola del C4 | `enviada`, `intentos`, `ultimo_error` para reintento |

Tres decisiones estructurales que conviene no deshacer al mantener el esquema:

- **No existe ninguna política `DELETE` en todo el esquema.** Con RLS activo, lo
  que no tiene política está prohibido. La ausencia materializa el RNF-02:
  agregar una política de borrado rompería el requisito.
- **Las tablas de negocio no usan `ON DELETE CASCADE`**; nada se borra en
  cadena. La única excepción es `perfiles.id references auth.users(id) on delete
  cascade`, que es el vínculo con Auth y no una tabla de negocio.
- **Las ocho políticas de UPDATE llevan `USING`, y las cuatro que protegen la
  pertenencia llevan además `WITH CHECK` explícito** (empresas, clientes,
  proyectos y alcances): `USING` filtra la fila anterior y `WITH CHECK` valida
  la fila resultante, que es donde un cambio mal hecho podría mover la fila
  fuera de la empresa. En contratistas, cotizaciones, acuerdos y hitos basta el
  `USING` —PostgreSQL lo aplica también a la fila resultante cuando no hay
  `WITH CHECK`— porque lo que cambia allí es un estado, no la pertenencia.

Los enumerados del esquema (`rol_usuario`, `estado_proyecto`, `estado_alcance`,
`estado_cotizacion`, `estado_hito`) son el espejo en base de datos de los
estados del modelo.

## 5. Despliegue en producción (Vercel)

`vercel.json` despliega el frontend estático de Vite y la API Express como
función serverless:

```json
{
  "$schema": "https://openapi.vercel.sh/vercel.json",
  "regions": ["gru1"],
  "rewrites": [
    { "source": "/api/(.*)", "destination": "/api" },
    { "source": "/((?!api/).*)", "destination": "/index.html" }
  ]
}
```

1. Conectar el repositorio en Vercel (preset **Vite**).
2. Cargar las seis variables de la sección 2.2: las `VITE_*` normales, las
   privadas marcadas *Sensitive*. Las opcionales solo si se quiere cambiar el
   valor por defecto.
3. Desplegar y verificar `https://<dominio>.vercel.app/api/health` →
   `{"baseDatos":"ok"}`.

Cada push a `main` dispara un despliegue nuevo.

## 6. Guía de extensibilidad

### 6.1 Añadir un estado nuevo al patrón State (sin tocar el control)

1. Crear la clase que herede de `EstadoCotizacion` o `EstadoHitoPago` (en el
   núcleo C++: instancia compartida sin datos, expuesta con `instancia()`).
2. Sobrescribir **únicamente** las operaciones que el nuevo estado permite. Las
   que no se sobrescriben heredan el rechazo de la clase base, así que ninguna
   transición ilegal queda abierta por omisión.
3. Desde los estados que deban llegar al nuevo, invocar el método protegido
   `transicionar(contexto, NuevoEstado::instancia())`.
4. En la base, agregar el valor al enum correspondiente (`estado_cotizacion` o
   `estado_hito`) y ajustar solo los triggers que deban conocerlo.

El control (servicios) no se modifica: delega en `contexto.operacion()`. Es el
principio abierto/cerrado aplicado literalmente.

### 6.2 Añadir una implementación de persistencia (sin tocar los servicios)

1. Los servicios dependen de las interfaces `IRepositorioProyectos`,
   `IRepositorioAlcances`, `IRepositorioCotizaciones`, `IRepositorioAcuerdos` e
   `IRepositorioReportes`. Crear la nueva implementación (memoria, SQL, otro
   motor).
2. Inyectarla en el ensamblado: `src/main.cpp` en el núcleo —que actúa como raíz
   de composición— o `server/repositories/` en la API.
3. Ningún servicio cambia: el acoplamiento es con la abstracción, no con la
   clase concreta.

### 6.3 Añadir un caso de uso (endpoint)

1. Ruta en `server/routes/` → controlador en `server/controllers/` (valida
   sintaxis con el esquema de `server/schemas/`).
2. Lógica en `server/services/` (orquestación; las reglas **estructurales** van
   a la base).
3. Acceso a datos en `server/repositories/`.
4. Si la regla debe ser imposible de saltar (doble pago, exclusividad del
   acuerdo), va en una migración nueva como trigger o índice único parcial.

### 6.4 Cambiar el canal de notificaciones

La cola vive en la tabla `notificaciones`; el envío real lo hace el proveedor
configurado con `RESEND_API_KEY` desde
`server/notificaciones/correo.service.js`. Para cambiar de proveedor se modifica
solo ese módulo, sin tocar servicios ni reglas.

## 7. Solución de problemas

| Síntoma | Causa probable | Solución |
| --- | --- | --- |
| La API arranca pero todo falla contra la base | Se ejecutó `node server/dev.js` sin `--env-file` | Usar `npm run dev:api` |
| Un script termina con «Faltan VITE_SUPABASE_URL…» | Falta `--env-file=.env` | `node --env-file=.env scripts/<script>.mjs` |
| `npm run dev` no arranca | Node 18 con Vite 8 | Actualizar a Node 20.19+ |
| `/api/health` no responde en el 3000 | El puerto por defecto es **3001** | Probar `http://localhost:3001/api/health` o fijar `API_PORT` |
| `probar-api.mjs` imprime el modo de uso | Falta el correo como primer argumento | `node --env-file=.env scripts/probar-api.mjs <email> [ruta]` |
| El seed reporta éxito pero las credenciales siguen viejas | Seed no idempotente (corregido en `854ce02`) | Actualizar a `main`: el seed reescribe contraseña y rol del usuario existente |
| Recursión entre políticas RLS | Función auxiliar no marcada | Marcar `SECURITY DEFINER` y fijar `search_path` |
| Una UPDATE mueve una fila fuera de la empresa | Política de UPDATE sin `WITH CHECK` | Las cuatro políticas de pertenencia (empresas, clientes, proyectos, alcances) llevan `WITH CHECK` explícito |
| Un rol borra datos que no debe | Política de DELETE creada por error | No existen políticas de DELETE: con RLS, lo que no tiene política está prohibido |
| Correos no salen | `RESEND_API_KEY` revocada o sin dominio verificado | Rotar la llave en Resend y actualizar solo el `.env` y Vercel |
| `/api/health` falla en producción | Credenciales de BD o proyecto pausado | Verificar `SUPABASE_SECRET_KEY` y el estado del proyecto en Supabase |

## 8. Referencias internas

- ADR-01 a ADR-05: `docs/04_Decisiones/ADR_Decisiones_Arquitectura.md`
- Visión de arquitectura y matriz RF/RNF: `docs/01_Arquitectura/01_Vision_Arquitectura.md`
- Endpoints y esquema: `docs/02_Modulos/03_Backend_API_DB.md`
- Frontend: `docs/02_Modulos/02_Frontend_SPA.md`
- Guía de setup original: `docs/03_Guias/03_Guia_Setup_Despliegue.md`
- Mapa de contenido maestro: `docs/00_MOC/_MOC_MAESTRO.md`
- Manual de usuario: `docs/Manual_Usuario.md`
- Bitácora metodológica: `docs/Bitacora_Metodologica.md`
