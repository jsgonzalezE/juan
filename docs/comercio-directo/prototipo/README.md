# Prototipo · Comercio directo (Direct Trade)

Prototipo de la categoría **Comercio directo** de juanitocoffee.com. Copia la plantilla de las categorías del sitio (cabecera, hero, banners y pie de Café verde) y cambia solo el contenido: fincas, caficultores y sus lotes, que salen directo desde Colombia.

Quedan **dos formas de presentar la misma idea**, las dos que se eligieron de las cinco anteriores (la 3 y la 4). La idea parte de la versión «Retratos de finca»:

- Un panel de retratos con un interruptor **Fincas / Caficultores**.
- Al tocar un retrato se abre el bloque grande de esa finca con los lotes que tiene hoy.
- Cada lote es una **tarjeta de producto**, como en la tienda del sitio.
- Cada lote abre su **página de producto** con el formato `pdp` del sitio: descripción, notas de taza, información y compra.
- Arriba hay un **buscador** («geisha», «lavado», «Acevedo», el nombre de una finca o de un caficultor) y **filtros** por municipio, proceso y variedad. Cuando hay muchas fincas se muestran por tandas, con un botón «Ver N fincas más».

> **Es un prototipo.** Los precios, los kilos, las fotos de las bolsas y cuatro de las cinco fincas son de ejemplo y la página lo dice. No cobra, no envía correos y no guarda nada fuera del navegador.

## Cómo abrirlo

```bash
cd docs/comercio-directo/prototipo
python3 -m http.server 8765
```

Luego abre `http://127.0.0.1:8765/`. No necesita instalar nada.

Abajo hay una barra para pasar de forma y cambiar ES/EN. El botón ☰ abre la lista de formas (con una estrella para marcar favoritas) y la pestaña **Pruebas**, con los casos de compra de la auditoría a un toque: quedan 4 kg, dos compradores y un último kilo, la finca vendió por fuera, cancelar dos veces, enlace antiguo a una próxima cosecha… El escenario 8 carga **50 fincas de prueba** para ver cómo se navega cuando hay muchas.

## Las dos formas

| N.º | Dirección | Nombre | Cómo se ve |
|---|---|---|---|
| 3 | `#v33-es` | Se abre en su sitio | Los retratos forman una cuadrícula; la finca que tocas se despliega ahí mismo, debajo de su fila. Arriba del bloque dice «Finca 2 de 5» y tiene flechas para pasar a la finca anterior o a la siguiente; al final, un botón grande «Siguiente finca». |
| 4 | `#v34-es` | Todas a la vista | Todas las fincas, una debajo de otra, cada una con sus cafés. Los retratos de arriba son el índice. Al bajar aparece una tira fija con las fincas (marca la que estás leyendo) y una lupa que lleva al buscador. |

Para inglés, cambia `-es` por `-en`. La página de un lote es `#v33-es/lote/<id>`; con formato y tamaño, `#v33-es/lote/<id>/green/k5`. Al volver de un lote, la página queda donde estaba y con la misma búsqueda.

## Reglas de compra que cumplen las dos

1. **Un solo saldo de verde por lote**, en gramos, que comparten todos los formatos: verde de 1, 5 y 10 kg y tostado de 12 oz y 2 lb. Un tamaño que ya no cabe se bloquea.
2. **Un pedido por lote.** Cada lote se autoriza y se paga aparte.
3. **Se autoriza al comprar y se cobra solo si la finca confirma** en 24 horas. Si no confirma, se anula y los gramos vuelven al lote.
4. **Las próximas cosechas solo aceptan avisos.** No se venden ni se reservan.
5. **Los 35 kg se cotizan aparte** y no entran al carrito.

## Qué hay en cada carpeta

| Ruta | Qué es |
|---|---|
| `index.html` | Cabecera, banners y pie copiados de la página Café verde del sitio, con el hueco donde entra cada forma. |
| `css/site.css` | Estilos del sitio, recortados a lo que usa esta página. |
| `css/site-changes.css` | Los dos cambios que el sitio necesitaría en su encabezado para recibir el sexto enlace. |
| `css/dt.css` | Componentes nuevos de la categoría: retratos, tarjetas de producto y página de producto. |
| `js/dt.js` | Lo común: idioma, tarjetas y página de producto, carrito, pago por lote, avisos, formulario para caficultores y barra de formas. |
| `js/idea.js` | Las piezas que comparten las dos formas: retratos, interruptor Fincas / Caficultores, bloque de la finca, buscador, filtros y «Ver más». |
| `js/data.js` | Fincas y lotes de ejemplo, en español e inglés. |
| `js/jmb.js`, `js/jmt.js` | Copias del menú de teléfono y del menú de tableta del sitio, con la categoría nueva. El comentario inicial de cada archivo lista los cambios. |
| `js/manifest.js` | Lista de formas. |
| `v/vNN.js` | Una forma por archivo. |
| `img/` | Fotos del sitio que usa la página (`img/m/` son las de teléfono). |
| `pruebas/` | Pruebas automáticas. |

## Qué es de ejemplo

- **Fincas**: Finca Miraflores es real. Las otras cuatro son de ejemplo.
- **Retratos**: solo hay retratos de dos fincas. Las demás muestran «Retrato por subir» sobre la foto de su finca.
- **Bolsas**: el sitio solo tiene dos fotos de producto publicadas; se repiten en todos los lotes con la nota «Foto de ejemplo».
- **Precios, kilos y descripciones**: de muestra, marcados en la página.

## Pruebas

Necesitan Node y Playwright (`npm install` dentro de `pruebas/`), con el servidor local abierto.

```bash
cd pruebas
node humo.js                 # el recorrido del comprador en las dos formas
node compra.js http://127.0.0.1:8765 v33   # reglas de compra en una forma
node teclado.js              # el mismo recorrido solo con teclado
node navegacion.js           # buscador, filtros, «Ver más», finca anterior / siguiente y la tira de fincas, con 5 y con 50 fincas
node cabecera-y-menus.js     # cabecera, menús, buscador y pie
bash todas.sh                # todas; deja el resumen en salida/resumen.txt
```

## Lo que cambia frente al sitio de hoy

- **Sexto enlace en el menú**: «Comercio directo» / «Direct Trade», en el menú de teléfono, de tableta y de escritorio, en el buscador del teléfono y en el pie.
- **Menú de tableta de 768 a 1279 px** (hoy llega a 1024 px). Con seis enlaces, el menú horizontal no cabe en una fila por debajo de 1280 px.
- **Menú de escritorio en una fila desde 1280 px**: entre 1280 y 1439 px los enlaces ceden margen poco a poco.
- **Buscador del teléfono**: la palabra resaltada ya no se separa del resto del nombre.
- **Foto de la tarjeta de Trazabilidad** en el menú de teléfono: se usa otra foto del sitio, porque la actual lleva la marca de agua de un tercero.

El detalle de cada cambio y sus medidas está en la sección G de la auditoría (`docs/comercio-directo/AUDITORIA.md`, en la rama de la auditoría).
