# Cuentas de casa — portal de consulta por IP

Este repositorio público contiene **solo la interfaz y la lógica de autorización**. El archivo con compras, importes y saldos **NO** se guarda en GitHub.

## Acceso sin contraseña

La portada de la página es pública. El archivo completo se descarga **solo si la IP pública de la solicitud coincide con `HOME_IP`**. Ya no se requiere contraseña ni código.

1. Conéctate al Wi-Fi doméstico.
2. Abre la web y pulsa **Ver la IP de esta red**.
3. Configura esa IP pública en Vercel como variable cifrada `HOME_IP` para producción (no uses una IP local 192.168.x.x).
4. Vuelve a desplegar el proyecto. Si cambia la IP pública del proveedor, hay que actualizar esa variable.

Si falta `HOME_IP` o el archivo privado, el servidor **deniega el acceso por defecto**.

## Datos privados

El JSON con `summary` y `lists` debe permanecer **solo en las variables privadas de Vercel**:

- `LEDGER_DATA_BR`: Brotli + base64 (preferida).
- `LEDGER_DATA_GZ`: gzip + base64 (alternativa).
- `LEDGER_DATA`: JSON literal (alternativa).

Cada lista contiene `label`, `period`, `state`, `total`, `note` y `rows`. Cada movimiento muestra fecha, comercio, pagador, importe original, efecto en el saldo, clasificación y estado.

Nunca incluyas el archivo financiero en HTML, JavaScript público, commits ni GitHub Issues.

## Advertencia importante

El bloqueo por IP **no equivale a una cuenta privada con autenticación**. Quien use la red de casa y pueda acceder a la URL puede ver las cuentas; si un proveedor comparte la misma IP pública con otras casas, podrían verse afectadas las restricciones. VPN, datos móviles e IP dinámica pueden impedir el acceso legítimo. Si los datos son especialmente sensibles, vuelve a habilitar autenticación además de la IP.

La página no envía WhatsApp automáticamente; solo permite copiar texto.
