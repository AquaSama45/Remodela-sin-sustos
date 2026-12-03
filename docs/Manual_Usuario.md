# Manual de Usuario — Remodela sin sustos

**Proyecto:** Remodela sin sustos — Obra Clara S.A.S.
**Alcance:** Operación funcional del MVP (Release 1) y comportamiento esperado de cada pantalla
**Versión:** 1.0 (entrega final — commit `854ce02`)
**Repositorio:** https://github.com/AquaSama45/Remodela-sin-sustos
**Autores:** Johan Emmanuel David Garcés (202410243) · Juan Esteban Acevedo Patiño (202420016)

> **Cómo usar este manual:** cada rol tiene su sección con los pasos de sus
> flujos, ejemplos de datos válidos y la interpretación de los mensajes del
> sistema. Las secciones 3 y 4 resumen los datos aceptados por formulario y los
> mensajes comunes con lo que hay que hacer en cada caso.

---

## 1. La regla que atraviesa todo el sistema

Remodela sin sustos acompaña una remodelación desde que se define qué se va a
hacer hasta que se paga el último hito, con una sola regla de fondo: **nadie
cobra por delante del avance**. Cada desembolso exige el avance acumulado que lo
sustenta, y toda desviación de costo frente a lo acordado aparece como alerta
antes de que el dinero salga.

## 2. Acceso y roles

El sistema autentica por rol (RNF-03): cada persona ve únicamente su información
y sus obras.

| Rol | Qué puede hacer | Qué no puede |
| --- | --- | --- |
| **Coordinador** | Administra obras, define el alcance oficial, compara cotizaciones, formaliza acuerdos y libera pagos | Cotizar en nombre de un contratista |
| **Auxiliar** | Apoyo de coordinación: registro y consulta | Sellar el alcance, aceptar ofertas ni autorizar pagos |
| **Contratista** | Vista de campo mobile-first: cotiza y reporta avance diario. Solo ve sus obras asignadas | Modificar el alcance ni registrar sus propios pagos |
| **Cliente** | Consulta el acuerdo y el estado de su obra (pantalla propia planificada para el Release 2) | Editar cualquier información |
| **Gerencia** | Consolidado del portafolio y rentabilidad (Release 2) | Operar obras individuales |

En la pantalla de **Login** hay accesos rápidos de demostración por rol con los
usuarios del caso ancla, cargados por `scripts/seed.mjs`. Después de iniciar
sesión, el menú lateral muestra solo las secciones del rol activo; al salir, el
sistema regresa al login.

Un usuario que intenta una acción fuera de su rol no la ejecuta: ve la pantalla
de acceso restringido. La restricción no vive solo en la interfaz, también en
las políticas de la base de datos, de modo que tampoco se puede saltar llamando
la API directamente.

## 3. Guía por rol

### 3.1 Coordinador

**a) Definir el alcance oficial de la obra (US-01 / UC1)**

1. Abrir la obra desde el **Dashboard** → **ProyectoDetalle**.
2. En la pestaña de alcance, registrar primero los **ambientes** (Cocina, Baño),
   para cada ambiente sus **partidas de trabajo** (demolición, enchapes,
   instalaciones hidráulicas y eléctricas, mobiliario, acabados) y en cada
   partida los **materiales** con su unidad.
3. Guardar: el borrador se autoguarda en el navegador y avisa si hay cambios sin
   guardar.
4. **Sellado oficial**: confirmar en el modal. El alcance queda fechado, en modo
   lectura y con candado: todos los contratistas cotizarán exactamente lo mismo.

Ejemplo de datos válidos: Cocina → partida «Enchapes» → materiales «Porcelanato
60×60, pegante, boquillas grises»; partida «Instalación hidráulica» → «Llaves
mezcladoras, tubería PVC 3"».

> El sellado es irreversible y por eso pide confirmación explícita. Es
> intencional: el alcance oficial es la base contra la cual se compara todo lo
> que viene después. Para cambiar algo ya sellado está el flujo formal de cambio
> de alcance (UC9), que deja descripción, impacto en costo y fecha en el
> historial sin sobrescribir nada.

**b) Comparar cotizaciones (US-03 / UC3)**

1. Esperar a que existan al menos **dos** cotizaciones en estado *Enviada*.
2. Abrir el **Comparador**: la tabla matriz presenta partida por partida
   materiales, mano de obra, imprevistos, plazo, hitos y exclusiones de todas
   las ofertas sobre el mismo formato.
3. Los badges destacan el mejor costo y el menor tiempo. Ajustar el orden si
   hace falta.

La comparación es partida por partida, no solo por el total: dos ofertas con el
mismo total pueden repartir muy distinto el riesgo.

**c) Formalizar el acuerdo (US-04 / UC4)**

1. Elegir la oferta ganadora y pulsar **Aceptar oferta** (confirma en modal).
   Las demás cotizaciones quedan *Rechazadas* con su motivo registrado.
2. Verificar los **hitos de pago** propuestos: porcentajes editables que deben
   sumar **exactamente 100 %**; el sistema recalcula montos si se ajustan y el
   último hito absorbe el residuo de redondeo.
3. Formalizar: el proyecto pasa a *En ejecución*, los hitos quedan *Pendientes*
   y el sistema genera el **acta imprimible** en una sola página con membrete y
   líneas de firma (Coordinación, Contratista y Cliente). Exportar a PDF con el
   diálogo de impresión del navegador.

**d) Hitos y pagos (US-07 / UC8)**

1. Abrir el **HitosPagoPanel**: contrasta el avance físico contra el desembolso
   financiero.
2. Un hito solo se paga si el avance sustentado alcanza su exigencia. El
   semáforo marca **Listo** (habilitado), **Retenido** (avance insuficiente) o
   **Pagado**.
3. Para pagar: **Registrar pago** → comprobante bancario (referencia, medio y
   fecha) → confirmar.
4. Para **retener**: registrar la nota de retención; el hito sigue pendiente y
   la nota queda en el historial.

### 3.2 Contratista (desde el celular — Vista de Campo)

**a) Cotizar la obra (US-02 / UC2)**

1. Entrar a **Vista de Campo** y elegir el modo **Cotizar**.
2. Seleccionar la obra asignada (solo aparecen sus obras).
3. Completar las **5 categorías obligatorias**: materiales, mano de obra,
   imprevistos, tiempo (días) y forma de pago. El **totalizador** calcula en
   tiempo real.
4. Definir los **hitos de pago**: porcentajes editables que deben sumar 100 %
   (solo valores positivos; el teclado numérico está forzado en móvil).
5. **Exclusiones**: detallarlas o, si realmente no hay, marcar la casilla
   *«Declaro que NO hay exclusiones»*. No se puede enviar sin una de las dos.
6. **Enviar**: la cotización queda *Enviada* y bloqueada. Para corregir algo
   después se registra una versión nueva, enlazada a la anterior.

**b) Reportar avance (US-05 / UC5)**

1. En **Vista de Campo**, modo **Reportar**: elegir obra y partida.
2. Registrar el **porcentaje de avance** (no puede ser menor ni igual al último
   reportado), la descripción de la jornada y el **costo real acumulado**;
   añadir foto si aplica.
3. El borrador se guarda offline: si la conexión de la obra falla, el reporte no
   se pierde.
4. Enviar. Si el costo acumulado supera el umbral de la empresa (por defecto
   10 %), el sistema genera la **alerta de desviación** (US-06) visible para la
   coordinación.

**Cómo leer la alerta.** El sistema calcula el costo esperado para el avance
reportado según el acuerdo y lo compara con el costo real. Una desviación del
17,1 % significa que lo gastado supera en ese porcentaje lo que el acuerdo
preveía para ese nivel de avance. El banner no bloquea la operación: informa
para que la decisión de seguir, renegociar o retener un desembolso se tome con
el dato a la vista.

### 3.3 Auxiliar

Mismo acceso que la coordinación en modo de apoyo: consulta y registro de
documentos. Las acciones críticas —sellado del alcance, aceptación de la oferta,
formalización y pagos— las ejecuta el Coordinador.

### 3.4 Cliente (Release 2)

La consulta del acuerdo y del estado de la obra en pantalla propia está
planificada para el Release 2 (US-08). En el Release 1 el cliente recibe el
**acta del acuerdo en PDF**, impresa o compartida por la coordinación.

### 3.5 Gerencia (Release 2)

El consolidado de portafolio y rentabilidad (US-09) entra con el Release 2. En
el Release 1 la información consolidada se consulta desde la vista de
coordinación.

## 4. Ejemplos de datos válidos por formulario

| Formulario | Campo | Ejemplo válido | Regla que valida |
| --- | --- | --- | --- |
| Alcance | Ambientes / Partidas | Cocina → Enchapes | Todo ambiente exige al menos una partida |
| Alcance | Material y unidad | Porcelanato 60×60 — `m2` | Texto no vacío; unidades `un`, `m2`, `ml`, `kg` |
| Cotización | Costos | Materiales 8.400.000; Mano de obra 3.200.000; Imprevistos 600.000 | Solo valores no negativos |
| Cotización | Tiempo | 21 | Días > 0 |
| Cotización | Hitos | Hito 1: 50 %, Hito 2: 50 % | La suma debe ser exactamente 100 % |
| Cotización | Exclusiones | «No incluye electrodomésticos ni acabados adicionales» | Texto o casilla «sin exclusiones» |
| Avance | Porcentaje | 45 | Mayor al último reporte y entre 0 y 100 |
| Avance | Costo real | 12.750.000 | No negativo |
| Avance | Fecha | 2026-12-01 | No puede ser futura |
| Pago | Comprobante | «Transferencia Bancolombia *1234» | Referencia, medio y fecha obligatorios |

## 5. Mensajes del sistema y qué hacer

Los mensajes vienen de tres lugares y conviene distinguirlos:

- **Validación de formulario** — texto bajo el campo. El dato no cumple el
  formato: se corrige ahí mismo y se reintenta.
- **Regla de negocio** — mensaje descriptivo tras enviar. La operación es válida
  en forma pero no en este momento del proceso. Siempre dice qué falta para que
  sea posible.
- **Error de conexión** — banner general. La API o la base no respondieron.

| Mensaje o señal | Significado | Qué hacer |
| --- | --- | --- |
| «Faltan categorías obligatorias» (materiales, mano de obra, imprevistos) | La cotización no está completa | Completar las categorías señaladas antes de enviar |
| Casilla «Declaro que NO hay exclusiones» exigida | Sin exclusiones detalladas | Detallar exclusiones o marcar la casilla si realmente no hay |
| «La suma de los hitos debe ser 100 %» | Distribución de hitos incompleta | Ajustar porcentajes hasta sumar 100 % |
| «Una cotización enviada no puede modificarse» | La oferta ya quedó bloqueada | Registrar una versión nueva; la anterior queda en el historial |
| Avance rechazado: «no puede ser menor o igual al último reportado» | Regla de avance no regresivo | Revisar el valor vigente en pantalla y reportar un avance superior |
| Banner rojo de **desviación de sobrecosto** | El costo real acumulado supera el umbral (10 % por defecto) | Revisar partidas con mayor costo y preparar el ajuste antes del siguiente desembolso |
| Hito **Retenido por avance insuficiente** | El avance sustentado no alcanza la exigencia del hito | Reportar más avance antes de volver a intentar el pago |
| Pago de un hito ya Pagado rechazado | Bloqueo de doble pago | No reintentar: verificar el comprobante en el historial del hito |
| Alcance en modo lectura con candado | El alcance está sellado como oficial | Los cambios entran por el flujo formal de cambio de alcance (UC9) |
| Pantalla de acceso restringido | El rol no tiene permiso sobre esa obra o sección | Volver al inicio; si es un error, consultar con la coordinación |
| «Indisponibilidad temporal» al guardar | Fallo de conexión con la base | Reintentar; los borradores locales no se pierden |

Los mensajes de regla de negocio nunca son genéricos: dicen qué regla se
incumplió y qué hace falta. En el núcleo de consola corresponden a la excepción
`ReglaDeNegocio`, que se captura en un único punto de la interfaz y se traduce a
texto de negocio. Esa es la razón de que el sistema no muestre nunca un error
técnico crudo a quien opera.

## 6. Datos de prueba (caso ancla — Obra Clara S.A.S.)

Cargados con `node --env-file=.env scripts/seed.mjs`:

| Obra | Contratista de prueba | Contexto |
| --- | --- | --- |
| Cocina y baño en **Laureles** (78 m², $21.900.000) | Carlos Pérez | Llave en mano |
| Casa dos pisos en **Sabaneta** (120 m², $38.500.000) | Gustavo Osorio | Administración — caso de la alerta de sobrecosto (+18 %) |
| Cocina en **Belén** (63 m², $14.700.000) | Mateo Henao | Taller de acabados |

El seed crea siete usuarios que cubren los cinco roles (coordinación, auxiliar,
gerencia, tres contratistas y un cliente). Los accesos rápidos del login abren
cada rol con estos datos, de modo que los recorridos del manual se pueden
practicar de punta a punta.

## 7. Operación desde el núcleo de consola

El núcleo en C++17 opera los mismos casos de uso desde un menú de texto, sin
base de datos ni conexión:

```bash
cd sprint1-cpp && make && ./build/remodela
```

El menú recorre, en el mismo orden de este manual, UC1 a UC5 y UC8: definir
alcance, registrar cotización, comparar, generar acuerdo, reportar avance y
registrar pago. Las reglas y los mensajes son los mismos que en la plataforma
web porque ambos implementan el mismo diagrama de clases. Los datos viven en
memoria: al cerrar el programa se pierden, por diseño.

## 8. Verificación rápida de los flujos (equipo y pruebas)

```bash
node --env-file=.env scripts/flujo-cotizacion.mjs   # UC1–UC4: alcance → cotizar → comparar → acuerdo
node --env-file=.env scripts/flujo-obra.mjs         # UC5–UC8: avance → desviación → hitos → pagos
```

Ambos scripts necesitan `--env-file=.env` y la API corriendo
(`npm run dev:api`, puerto 3001). Detalles de entorno y solución de problemas:
`docs/Manual_Tecnico.md`.
