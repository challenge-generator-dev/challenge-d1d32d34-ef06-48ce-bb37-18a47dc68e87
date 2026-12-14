# AGENTS.md

Instrucciones para el agente de IA que abra este repositorio (Claude Code, Cursor, Codex, Copilot, Gemini). Se cargan solas: no hay que pegar nada en ningun chat.

## Que es este repositorio

Es el codigo base de un reto de aprendizaje de Pragma: **Desarrollo de API REST para catálogo de productos**.

| | |
|---|---|
| Tema | Construccion de APIs REST con Express |
| Nivel | advanced-l2 |
| Chapter | Backend |
| Especialidad | Node |
| Stack | TypeScript 5.7 / Express 4 |
| Patron arquitectonico | Arquitectura hexagonal por puertos y adaptadores, con dominio y casos de uso independientes de Express, adaptadores HTTP de entrada y un adaptador de salida para el catálogo externo. |
| Tiempo estimado | 8 horas |

## Receta del stack

Esqueleto obligatorio:

- `package.json y tsconfig.json en la raiz`
- `src/main.ts como bootstrap`
- `src/domain con entidades y puertos`
- `src/application con casos de uso`
- `src/infrastructure con repositorios y controller`
- `Express como framework (vinculante: no mezcles otro framework del mismo ecosistema)`

Trampas conocidas:

- No inventes versiones de npm. Usa rango con caret (`^5.7.2`) sobre una version que exista, o deja que el paquete la resuelva. Una version inexistente (ej. `@types/react-router-dom@6.19.0`) hace fallar `npm install` con ETARGET y el proyecto no instala.
- Los paquetes `@types/*` solo hacen falta para librerias que no traen sus propios tipos. React Router, NestJS y Prisma ya los traen: agregar `@types/` de esos rompe o sobra.
- El `tsconfig.json` es obligatorio: sin el, `tsc` no sabe que compilar.

Dependencias:

- @types/supertest 7.2.1
- express 4.22.3
- supertest 7.3.2
- tsx 4.23.16
- zod 4.6.7
- @types/express 4.17.25
- @types/node 22.20.5
- typescript 5.7.3
- jest 29.7.0
- ts-jest 29.2.5
- @types/jest 29.5.14

## Tu tarea

Dejar este proyecto en estado **verificable**: que el comando de verificacion corra sin errores. Escribi los archivos en disco, en este repositorio. No generes ZIPs ni archivos adjuntos.

En orden:

1. Corre `npm install --no-audit --no-fund && npm run build` y mira que falla.
2. Completa lo que falte de la lista de abajo: manifiesto de dependencias, punto de entrada, capa de interfaz y las capas del patron declarado.
3. Arregla SOLO los errores que impiden compilar o arrancar.
4. Volve a correr `npm install --no-audit --no-fund && npm run build` hasta que pase.
5. Pará ahí.

## Regla dura: las fases son trabajo del humano

**PROHIBIDO implementar los entregables de las fases.** El valor del reto esta en que la persona los resuelva. Tu trabajo es que tenga un proyecto que arranca; el hueco pedagogico se queda como esta.

No resuelvas nada de esto:

- **Fase 1 — Definición de endpoints y validación básica**: Definición de endpoints y validación básica implementada.
- **Fase 2 — Manejo centralizado de errores**: Manejo centralizado de errores implementado en la API.
- **Fase 3 — Integración con servicio externo**: API integrada con el servicio externo y capaz de manejar posibles fallos.

Distincion operativa:

- **Arreglar** (si): import faltante, tipo que no existe, dependencia sin declarar, error de sintaxis, archivo referenciado que no existe.
- **No tocar** (no): logica de negocio incompleta, validaciones ausentes, secretos hardcodeados, APIs deprecadas que funcionan, concurrencia insegura, patrones mejorables. Eso es lo que la persona tiene que encontrar.

## Superficie de practica (NO completes)

Estos archivos SON el ejercicio de la persona. No los implementes; deja stubs. No toques la logica que el reto pide completar.

- [ ] `src/infrastructure/http/routers/product.router.ts` — La pieza p1 (Definición de endpoints Express y validación de entradas HTTP, fase f1) vive aqui: este archivo es su unico dueno (blueprint v2).
- [ ] `src/application/services/product.service.ts` — La pieza p2 (Casos de uso del catálogo independientes de HTTP y de infraestructura, fase f1) vive aqui: este archivo es su unico dueno (blueprint v2).
- [ ] `src/application/mappers/error-http-response.mapper.ts` — La pieza p3 (Mapeo puro y sanitización de errores de aplicación, fase f2) vive aqui: este archivo es su unico dueno (blueprint v2).
- [ ] `src/infrastructure/http/middlewares/error-handler.middleware.ts` — La pieza p4 (Middleware Express de manejo centralizado y seguro de errores, fase f2) vive aqui: este archivo es su unico dueno (blueprint v2).
- [ ] `src/infrastructure/http/clients/http-product-catalog.client.ts` — La pieza p5 (Adaptación de un servicio HTTP externo, mapeo de DTO y traducción de fallos, fase f3) vive aqui: este archivo es su unico dueno (blueprint v2).
- [ ] `src/infrastructure/http/validators/product-request.validator.ts` — absorbida: fuga de la pieza p1

## Mapa de fases

La **Fase 0** es clonar el repositorio, instalar dependencias y correr las pruebas de aceptacion: todas fallan porque la logica de cada pieza esta pendiente.

| Fase | Pieza (skill) | Archivo:simbolo | Criterios | Prueba | Comando |
|------|---------------|-----------------|-----------|--------|---------|
| f1 — Definición de endpoints y validación básica | Definición de endpoints Express y validación de entradas HTTP | `src/infrastructure/http/routers/product.router.ts:createProductRouter` | GET /products y GET /products/:id delegan en ProductServicePort y devuelven el contrato JSON del catálogo.; Una query de paginación inválida o un identificador en blanco produce ValidationError sin invocar el servicio.; Los fallos del servicio se entregan al mecanismo de errores sin fabricar una respuesta exitosa.; Los casos de uso del catálogo se prueban con un doble de ProductCatalogPort, sin depender de Express ni de un cliente HTTP. | `src/acceptance/f1.test.ts` | `npx jest --preset ts-jest --runInBand --forceExit src/acceptance/f1.test.ts` |
| f1 — Definición de endpoints y validación básica | Casos de uso del catálogo independientes de HTTP y de infraestructura | `src/application/services/product.service.ts:ProductService` | GET /products y GET /products/:id delegan en ProductServicePort y devuelven el contrato JSON del catálogo.; Una query de paginación inválida o un identificador en blanco produce ValidationError sin invocar el servicio.; Los fallos del servicio se entregan al mecanismo de errores sin fabricar una respuesta exitosa.; Los casos de uso del catálogo se prueban con un doble de ProductCatalogPort, sin depender de Express ni de un cliente HTTP. | `src/acceptance/f1.test.ts` | `npx jest --preset ts-jest --runInBand --forceExit src/acceptance/f1.test.ts` |
| f2 — Manejo centralizado de errores | Mapeo puro y sanitización de errores de aplicación | `src/application/mappers/error-http-response.mapper.ts:mapErrorToHttpResponse` | Los errores de validación, producto inexistente e indisponibilidad del catálogo se traducen respectivamente a respuestas 400, 404 y 503 con un cuerpo consistente.; Un error desconocido produce una respuesta 500 genérica que no expone stack traces, mensajes internos ni detalles del colaborador.; El middleware Express envía exactamente el estado y cuerpo calculados por el mapeador y delega con next cuando la respuesta ya comenzó o cuando el propio mapeo falla. | `src/acceptance/f2.test.ts` | `npx jest --preset ts-jest --runInBand --forceExit src/acceptance/f2.test.ts` |
| f2 — Manejo centralizado de errores | Middleware Express de manejo centralizado y seguro de errores | `src/infrastructure/http/middlewares/error-handler.middleware.ts:createErrorHandler` | Los errores de validación, producto inexistente e indisponibilidad del catálogo se traducen respectivamente a respuestas 400, 404 y 503 con un cuerpo consistente.; Un error desconocido produce una respuesta 500 genérica que no expone stack traces, mensajes internos ni detalles del colaborador.; El middleware Express envía exactamente el estado y cuerpo calculados por el mapeador y delega con next cuando la respuesta ya comenzó o cuando el propio mapeo falla. | `src/acceptance/f2.test.ts` | `npx jest --preset ts-jest --runInBand --forceExit src/acceptance/f2.test.ts` |
| f3 — Integración con servicio externo | Adaptación de un servicio HTTP externo, mapeo de DTO y traducción de fallos | `src/infrastructure/http/clients/http-product-catalog.client.ts:HttpProductCatalogClient` | El adaptador implementa ProductCatalogPort mediante HttpClient y los endpoints conservan su contrato sin conocer el DTO externo.; Los timeouts, respuestas 5xx y payloads externos inválidos se traducen a CatalogUnavailableError y el flujo HTTP responde 503 sin filtrar detalles internos.; Un 404 del servicio externo al consultar un producto se traduce a null y el caso de uso lo convierte en la respuesta 404 de producto inexistente.; Una corrida HTTP de punta a punta con el cliente externo simulado verifica el listado exitoso y al menos un fallo del proveedor. | `src/acceptance/f3.test.ts` | `npx jest --preset ts-jest --runInBand --forceExit src/acceptance/f3.test.ts` |

## Pruebas de aceptacion y ubicacion de la logica

Las pruebas de aceptacion (columna "Prueba" de la tabla) son de **solo lectura**: definen que significa "listo". No las edites, no las borres y no les agregues `skip`; lo que se resuelve es el codigo de cada pieza.

La logica de cada pieza va en su archivo; no la muevas a otro.

## Lo que falta y tenes que completar

No se detectaron huecos: estan los archivos declarados, el boilerplate del stack y ninguna referencia quedo colgando. Igual corre el comando de verificacion — que los archivos existan no garantiza que compilen.

### Presentes (24)

- `package.json`
- `tsconfig.json`
- `src/domain/models/catalog.ts`
- `src/domain/models/application-errors.ts`
- `src/domain/models/http-error-response.ts`
- `src/domain/ports/product-service.port.ts`
- `src/domain/ports/product-catalog.port.ts`
- `src/domain/ports/error-mapper.port.ts`
- `src/infrastructure/http/routers/product.router.ts`
- `src/application/services/product.service.ts`
- `src/application/mappers/error-http-response.mapper.ts`
- `src/infrastructure/http/middlewares/error-handler.middleware.ts`
- `src/infrastructure/http/clients/http-product-catalog.client.ts`
- `src/acceptance/f1.test.ts`
- `src/acceptance/f2.test.ts`
- `src/acceptance/f3.test.ts`
- `src/domain/ports/http-client.port.ts`
- `src/infrastructure/http/dtos/external-product.dto.ts`
- `src/infrastructure/http/clients/fetch-http-client.ts`
- `src/infrastructure/http/validators/product-request.validator.ts`
- `src/infrastructure/config/app-config.ts`
- `src/app.ts`
- `src/server.ts`
- `src/main.ts`

### Capas del patron declarado

Son las capas que la propuesta arquitectonica plantea, marcadas segun existan hoy en el repo. Orientan donde poner el codigo nuevo; no son una condicion para compilar.

- `src` (presente)
- `src/domain/models` (presente)
- `src/domain/ports` (presente)
- `src/application/services` (presente)
- `src/application/mappers` (presente)
- `src/infrastructure/config` (presente)
- `src/infrastructure/http/clients` (presente)
- `src/infrastructure/http/dtos` (presente)
- `src/infrastructure/http/middlewares` (presente)
- `src/infrastructure/http/routers` (presente)
- `src/infrastructure/http/validators` (presente)

## Verificacion

```bash
npm install --no-audit --no-fund && npm run build
```

El comando tiene que pasar SIN implementar los archivos de la superficie de practica: solo andamiaje.

Ese comando pasando es la definicion de "terminado" para vos.

## Convenciones que tenes que respetar

- Un solo ecosistema: no declares librerias de otro lenguaje ni mezcles gestores de paquetes.
- Toda libreria que uses tiene que estar declarada en el manifiesto de dependencias.
- Todo import declarado tiene que usarse; todo tipo usado tiene que existir o venir de una dependencia declarada.
- El patron es **Arquitectura hexagonal por puertos y adaptadores, con dominio y casos de uso independientes de Express, adaptadores HTTP de entrada y un adaptador de salida para el catálogo externo.**: los contratos (interfaces, puertos) los define la capa interna y los implementa la externa, nunca al revés.
- Los archivos que crees llevan implementacion real, no stubs: sin `TODO`, sin cuerpos vacios, sin `// getters y setters`.

## Contexto del candidato

Sirve para calibrar el nivel del codigo, no para resolver las fases.

- Perfil: Chapter Backend, Especialidad Desarrollador, Tecnología Node, Advanced L2
- Brecha que el reto ataca: Construir endpoints REST con validacion y manejo de errores (corrida e2e c1-1)
- Mision: Exponer el catalogo de productos

---

*Generado por Challenge Generator — Pragma. `README.md` tiene el enunciado completo del reto para la persona. `PROMPT_MEJORA.md` es la variante para pegar en un chat, si se prefiere ese flujo.*
