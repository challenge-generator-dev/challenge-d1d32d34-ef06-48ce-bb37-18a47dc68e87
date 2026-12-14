# Desarrollo de API REST para catálogo de productos

El sistema debe exponer un catálogo de productos a través de endpoints REST. Cada producto tiene un nombre, precio y stock. Los endpoints deben validar la entrada y manejar errores de manera centralizada. El catálogo se alimenta desde un servicio externo que proporciona los datos de los productos.

## Informacion General

| Campo | Valor |
|-------|-------|
| **Tema** | Construccion de APIs REST con Express |
| **Nivel** | advanced-l2 |
| **Tipo** | practical |
| **Tiempo estimado** | 8 horas |

## Stack

- **Lenguaje:** TypeScript 5.7
- **Framework:** Express 4
- **Version:** Node.js 22

## Fases del Reto

### Fase 0: Configuración del Proyecto

**Objetivo:** Tener el proyecto base del reto funcionando en tu máquina: clonar el repositorio, instalar las herramientas y ejecutar el comando de verificación antes de empezar a practicar.

**Tiempo estimado:** 15-30 minutos

**Instrucciones:**

- Instala las herramientas para ejecutar el proyecto: Node.js 18+ y npm.
- Clona el repositorio del reto (el enlace viene en la entrega del reto y en la sección "Repositorio del Proyecto" del PDF) y ábrelo en tu IDE.
- Instala las dependencias y ejecuta `npm install --no-audit --no-fund && npm run build` en la raíz del repositorio.
- Si el comando falla, revisa el mensaje: puede deberse a bloques de práctica (`TODO(reto)`) todavía vacíos; el resto del repositorio no debería romperlo.
- Ubica los archivos de práctica: son los que contienen `TODO(reto)` (búscalos en el repositorio). Lee el README.md y el AGENTS.md antes de empezar.

**Entregable:** Ejecuta `npm install --no-audit --no-fund && npm run build`; debe terminar sin errores. Si falla, revisa el mensaje antes de tocar código.

<details>
<summary>Pistas de conocimiento</summary>

- Los archivos con `TODO(reto)` son el ejercicio: el resto del repositorio ya está resuelto y no hace falta tocarlo.
- Si el comando de verificación falla, revisa la versión de las herramientas instaladas antes de modificar código.
- AGENTS.md describe el reto, el comando de verificación y las reglas del repositorio.

</details>

### Fase 1: Definición de endpoints y validación básica

**Objetivo:** Definir los endpoints necesarios para el catálogo de productos y aplicar validación básica a las entradas.

**Tiempo estimado:** 2 horas

**Instrucciones:**

- Identificar los endpoints necesarios para consultar y actualizar el catálogo de productos.
- Aplicar validación básica a las entradas de los endpoints para asegurar que los datos recibidos son correctos.

**Entregable:** Definición de endpoints y validación básica implementada.

<details>
<summary>Pistas de conocimiento</summary>

- Considera los tipos de datos esperados para cada campo del producto.
- Piensa en las reglas de negocio que deben aplicarse a la validación de entradas.

</details>

### Fase 2: Manejo centralizado de errores

**Objetivo:** Implementar un manejo centralizado de errores para los endpoints del catálogo de productos.

**Tiempo estimado:** 3 horas

**Instrucciones:**

- Diseñar una estrategia para manejar los errores de manera centralizada en la API.
- Asegurar que los errores sean devueltos al cliente de manera consistente y con información útil.

**Entregable:** Manejo centralizado de errores implementado en la API.

<details>
<summary>Pistas de conocimiento</summary>

- Considera los diferentes tipos de errores que pueden ocurrir y cómo comunicarlos al cliente.
- Piensa en cómo mantener la consistencia en la respuesta de errores a lo largo de la API.

</details>

### Fase 3: Integración con servicio externo

**Objetivo:** Integrar la API con un servicio externo que proporciona los datos del catálogo de productos.

**Tiempo estimado:** 3 horas

**Instrucciones:**

- Configurar la API para que se conecte con el servicio externo y recupere los datos del catálogo de productos.
- Asegurar que la integración sea robusta y maneje posibles fallos del servicio externo.

**Entregable:** API integrada con el servicio externo y capaz de manejar posibles fallos.

<details>
<summary>Pistas de conocimiento</summary>

- Considera cómo manejar la latencia y los posibles fallos del servicio externo.
- Piensa en cómo asegurar que la integración sea robusta y no afecte la disponibilidad de la API.

</details>

## Dimensiones Evaluadas

- **queEs**: ¿Qué son los endpoints REST y por qué son importantes en una API?
- **paraQueSirve**: ¿Para qué sirve la validación de entradas en una API REST?
- **comoSeUsa**: ¿Cómo se implementa el manejo centralizado de errores en una API REST?
- **erroresComunes**: ¿Cuáles son los errores comunes que pueden ocurrir al construir una API REST y cómo se pueden evitar?
- **queDecisionesImplica**: ¿Qué decisiones implica la integración de una API con un servicio externo?

## Criterios de Evaluacion

- Definición correcta de endpoints y validación básica implementada.
- Manejo centralizado de errores implementado en la API.
- Integración robusta con el servicio externo y capacidad para manejar posibles fallos.

## Mapa de fases

La **Fase 0** es clonar el repositorio, instalar dependencias y correr las pruebas de aceptacion: todas fallan porque la logica de cada pieza esta pendiente.

| Fase | Pieza (skill) | Archivo:simbolo | Criterios | Prueba | Comando |
|------|---------------|-----------------|-----------|--------|---------|
| f1 — Definición de endpoints y validación básica | Definición de endpoints Express y validación de entradas HTTP | `src/infrastructure/http/routers/product.router.ts:createProductRouter` | GET /products y GET /products/:id delegan en ProductServicePort y devuelven el contrato JSON del catálogo.; Una query de paginación inválida o un identificador en blanco produce ValidationError sin invocar el servicio.; Los fallos del servicio se entregan al mecanismo de errores sin fabricar una respuesta exitosa.; Los casos de uso del catálogo se prueban con un doble de ProductCatalogPort, sin depender de Express ni de un cliente HTTP. | `src/acceptance/f1.test.ts` | `npx jest --preset ts-jest --runInBand --forceExit src/acceptance/f1.test.ts` |
| f1 — Definición de endpoints y validación básica | Casos de uso del catálogo independientes de HTTP y de infraestructura | `src/application/services/product.service.ts:ProductService` | GET /products y GET /products/:id delegan en ProductServicePort y devuelven el contrato JSON del catálogo.; Una query de paginación inválida o un identificador en blanco produce ValidationError sin invocar el servicio.; Los fallos del servicio se entregan al mecanismo de errores sin fabricar una respuesta exitosa.; Los casos de uso del catálogo se prueban con un doble de ProductCatalogPort, sin depender de Express ni de un cliente HTTP. | `src/acceptance/f1.test.ts` | `npx jest --preset ts-jest --runInBand --forceExit src/acceptance/f1.test.ts` |
| f2 — Manejo centralizado de errores | Mapeo puro y sanitización de errores de aplicación | `src/application/mappers/error-http-response.mapper.ts:mapErrorToHttpResponse` | Los errores de validación, producto inexistente e indisponibilidad del catálogo se traducen respectivamente a respuestas 400, 404 y 503 con un cuerpo consistente.; Un error desconocido produce una respuesta 500 genérica que no expone stack traces, mensajes internos ni detalles del colaborador.; El middleware Express envía exactamente el estado y cuerpo calculados por el mapeador y delega con next cuando la respuesta ya comenzó o cuando el propio mapeo falla. | `src/acceptance/f2.test.ts` | `npx jest --preset ts-jest --runInBand --forceExit src/acceptance/f2.test.ts` |
| f2 — Manejo centralizado de errores | Middleware Express de manejo centralizado y seguro de errores | `src/infrastructure/http/middlewares/error-handler.middleware.ts:createErrorHandler` | Los errores de validación, producto inexistente e indisponibilidad del catálogo se traducen respectivamente a respuestas 400, 404 y 503 con un cuerpo consistente.; Un error desconocido produce una respuesta 500 genérica que no expone stack traces, mensajes internos ni detalles del colaborador.; El middleware Express envía exactamente el estado y cuerpo calculados por el mapeador y delega con next cuando la respuesta ya comenzó o cuando el propio mapeo falla. | `src/acceptance/f2.test.ts` | `npx jest --preset ts-jest --runInBand --forceExit src/acceptance/f2.test.ts` |
| f3 — Integración con servicio externo | Adaptación de un servicio HTTP externo, mapeo de DTO y traducción de fallos | `src/infrastructure/http/clients/http-product-catalog.client.ts:HttpProductCatalogClient` | El adaptador implementa ProductCatalogPort mediante HttpClient y los endpoints conservan su contrato sin conocer el DTO externo.; Los timeouts, respuestas 5xx y payloads externos inválidos se traducen a CatalogUnavailableError y el flujo HTTP responde 503 sin filtrar detalles internos.; Un 404 del servicio externo al consultar un producto se traduce a null y el caso de uso lo convierte en la respuesta 404 de producto inexistente.; Una corrida HTTP de punta a punta con el cliente externo simulado verifica el listado exitoso y al menos un fallo del proveedor. | `src/acceptance/f3.test.ts` | `npx jest --preset ts-jest --runInBand --forceExit src/acceptance/f3.test.ts` |

## Pruebas de aceptacion

Las pruebas de aceptacion (columna "Prueba" de la tabla) son de **solo lectura**: definen que significa "listo". No las edites, no las borres y no les agregues `skip`; lo que se resuelve es el codigo de cada pieza.

## Verificacion

Ejecuta este comando; debe terminar sin errores. Si falla, revisa el mensaje antes de tocar codigo:

```bash
npm install --no-audit --no-fund && npm run build
```

---

*Reto generado automaticamente por Challenge Generator - Pragma*
