# DDAI · Playwright API Testing Framework

Framework de pruebas de **API REST** con **Playwright + TypeScript**, parte del QA Lab de
[The QAlliance](https://github.com/mjadrianf). Diseñado como referencia de arquitectura:
service-objects, autenticación reutilizable (incluida **Azure AD client_credentials**),
configuración multi-entorno e integración con la **QA Console** vía CI.

> Corre **verde sin configuración** contra una API pública de demo
> ([restful-booker](https://restful-booker.herokuapp.com)). Apúntalo a tu API real
> cambiando un par de variables de entorno.

## Por qué está construido así

| Decisión | Razón |
|---|---|
| **Service-objects** (`BookingClient`) | Los tests hablan de negocio (`booking.create(...)`), no de URLs. Cambiar un endpoint se hace en un solo sitio. |
| **Fixture de auth con estrategias** | `none / static / login / azureAd` se eligen por env. El mismo framework sirve para una API pública o para una protegida con OAuth2. |
| **Config multi-entorno** | `ENVIRONMENT=dev\|test` selecciona base URL. Sin `if` regados por el código. |
| **Reporter JSON** | Cada corrida emite `results.json` que la QA Console ingiere para mostrar pass rate e historial. |
| **CI primero** | Las pruebas corren en GitHub Actions (gratis); el servidor solo recibe resultados. |

## Estructura

```
src/
  config/env.ts          entornos + parámetros de auth
  fixtures/auth.ts       estrategias de token (none/static/login/azureAd)
  fixtures/api.ts        test extendido: api + token + service-objects
  clients/BookingClient  service-object del recurso /booking
  data/booking.ts        builder de datos de prueba
tests/
  auth.spec.ts           healthcheck + obtención de token
  booking-crud.spec.ts   POST/GET/PUT/DELETE
  booking-validation.spec.ts  casos negativos (404, sin auth)
```

## Uso

```bash
npm install
cp .env.example .env
npm test            # corre contra la demo
npm run report      # abre el reporte HTML
```

### Apuntar a tu API (caso SGDelta)

```env
ENVIRONMENT=dev
BASE_URL_DEV=https://tu-api.example.com
AUTH_STRATEGY=azureAd
AZ_TENANT_ID=...
AZ_CLIENT_ID=...
AZ_CLIENT_SECRET=...
AZ_SCOPE=api://xxxx/.default
```

Con `azureAd`, el fixture pide un token `client_credentials` a
`login.microsoftonline.com/<tenant>/oauth2/v2.0/token` y lo deja disponible para los clients.
Para una API con Bearer, en `BookingClient.authHeaders()` cambia el `Cookie` por
`{ Authorization: \`Bearer ${this.token}\` }`.

## Integración con la QA Console

En CI, tras correr los tests, se empuja `results.json`:

```bash
npm run push:results   # usa QA_CONSOLE_URL y QA_INGEST_TOKEN
```

Configura en el repo de GitHub los **secrets** `QA_CONSOLE_URL`
(`https://lab.detrasdelalgoritmo.com`) y `QA_INGEST_TOKEN`. El workflow
(`.github/workflows/tests.yml`) corre en cada push, en PRs y a diario, y empuja solo si los
secrets existen.
