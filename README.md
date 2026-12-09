# Portal privado de cuentas familiares
Este repositorio **no contiene importes, recibos, nombres de comercios ni información bancaria privada**. Solo publica la interfaz y un endpoint protegido.

## Cómo se accede
La portada es pública, pero los datos se entregan únicamente cuando se cumplen **las tres condiciones**: 
1. La IP pública de la solicitud coincide exactamente con la variable de Vercel `HOME_IP`.
2. El código de acceso coincide con el SHA-256 guardado como `ACCESS_HASH`.
3. El JSON privado está cargado en la variable de Vercel `LEDGER_DATA_BR`, `LEDGER_DATA_GZ` o `LEDGER_DATA`.
Si alguna variable falta, el servidor responde 503 o 403 sin datos: **fail closed**.

## Configuración en Vercel
- Proyecto de Vercel enlazado al repositorio. Variables de entorno cifradas, solo en `production`.
- `HOME_IP`: IP pública del router de casa; entra a la portada desde ese Wi-Fi y pulsa **Ver IP**.
- `ACCESS_HASH`: hash SHA-256 de un código secreto privado, **no** pongas el código en este repositorio.
- `LEDGER_DATA_BR`: JSON privado comprimido con Brotli y codificado en base64 (recomendado). Como alternativa, se admite `LEDGER_DATA_GZ` (gzip en base64) o `LEDGER_DATA` (JSON literal), con `summary` y `lists`. Cada lista contiene `label`, `period`, `state`, `total`, `note` y `rows`; cada fila tiene `date`, `name`, `payer`, `full`, `impact`, `category`, `status`.
- Volver a desplegar después de modificar variables de entorno. Si cambia la IP del router, actualizar `HOME_IP`.

**Importante:** nunca pegues `LEDGER_DATA` en código público, ni en una página HTML ni en el cliente. La IP sola no es autenticación suficiente; el código sigue siendo obligatorio. La portada visible desde Internet no contiene cifras. La ausencia de garantía de disponibilidad absoluta aplica a cualquier hosting.

## Estado inicial y privacidad
La interfaz, libre de importes, es pública. El archivo privado permanece **cerrado por defecto** hasta establecer `HOME_IP` desde la red doméstica. Después se exige además el código secreto. Se puede copiar el resumen o cada lista para WhatsApp, sin enviar nada automáticamente.
