# Prototipo · Comercio directo (Direct Trade)

Prototipo de la categoría **Comercio directo** de juanitocoffee.com. Copia la plantilla de las categorías del sitio (cabecera, hero, banners y pie de Café verde) y cambia solo el contenido: fincas, caficultores y sus lotes, que salen directo desde Colombia.

La página abre en **D1 (`#v88-es`)**, la primera de **cinco versiones hechas sobre la D final (D1 a D5, `#v88-es` a `#v92-es`)**; cada una prueba una idea grande. Les sigue **la D final (`#v87-es`, «La D, terminada»)**: el dueño volvió a la D y pidió terminarla en una sola versión. Después están **diez versiones hechas sobre la E (`#v77-es` a `#v86-es`)**; cada una prueba una sola idea y se comparan entre sí con las flechas de la barra de abajo. **La E (`#v76-es`, «La D afinada»)** es la D con la sección de sabores y filtros pulida en tres rondas con compradores simulados (cuatro propuestas, luego dos, luego una) y con íconos en la barra que sigue al bajar. **La D (`#v75-es`, «Cada cosa con su nombre»)** sigue ahí para comparar; se armó con lo que mostraron compradores simulados al recorrer **las tres propuestas livianas A, B y C (`#v72-es`, `#v73-es` y `#v74-es`)**, que siguen ahí para comparar. También quedan **la 04 afinada (`#v71-es`)**, que el dueño encontró muy cargada, **la forma 4 («Todas a la vista»)** como estaba, para comparar, y **diez versiones de ella para computadora**. De esas, la favorita es **la 4.10 («Tienda por fincas»)**, y sobre ella hay **ocho ideas de mejora, 4.10A a 4.10H**, para escoger cuáles se juntan. En el celular esas diecinueve se ven igual que la 4; cambia solo cómo se ordena la página en pantallas grandes. Además hay **cinco opciones, 4.11 a 4.15**, que juntan las herramientas de la tienda en una barra con íconos y las abren en paneles dentro de la página; esas sí cambian también en el celular. Y hay **otras cinco, 4.16 a 4.20**, que vuelven a la 4.10 con las fincas en fotos grandes y un buscador normal, más discreto; también cambian en el celular. La idea parte de la versión «Retratos de finca»:

- Todas las fincas, una tras otra, cada una con su foto, su historia y los lotes que tiene hoy, y un interruptor **Fincas / Caficultores**.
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

## La forma 4 y sus diez versiones para computadora

| N.º | Dirección | Nombre | Cómo se ve en la computadora |
|---|---|---|---|
| 4 | `#v34-es` | Todas a la vista | Los retratos de arriba son el índice y debajo van todas las fincas, una tras otra, con sus cafés. Al bajar aparece una tira fija con las fincas (marca la que estás leyendo) y una lupa que lleva al buscador. |
| 4.1 | `#v41-es` | Índice al costado | Una columna fija a la izquierda con el buscador, los filtros y todas las fincas, con la que lees marcada; a la derecha, las fincas con sus cafés en tarjetas compactas. |
| 4.2 | `#v42-es` | Filtros de tienda | Los filtros a la izquierda, como en la tienda: buscador, municipio, proceso y variedad, cada uno con su número de lotes. A la derecha, las fincas más compactas. |
| 4.3 | `#v43-es` | Portada panorámica | Cada finca abre con una foto panorámica con su nombre, altura y frase; debajo, sus lotes en fichas compactas junto a su historia. Una barra fina marca la finca que lees. |
| 4.4 | `#v44-es` | Lista para comparar | Cada finca es una cabecera corta y una tabla de sus lotes: precio, kilos y estado en columnas alineadas de finca a finca. Se puede volver a las tarjetas. |
| 4.5 | `#v45-es` | Fincas en tarjetas | Cada finca es una tarjeta con su foto, dos líneas de su historia y todos sus lotes en lista, con precio y kilos. Dos o tres fincas lado a lado. |
| 4.6 | `#v46-es` | Estantes por finca | Cada finca es un estante: su foto y sus datos a la izquierda, sus lotes en fila y al final su historia, con flechas propias si no caben. Dos o tres fincas por pantalla. |
| 4.7 | `#v47-es` | Mapa del Huila | Un esquema del sur del Huila (no a escala) fijo a la izquierda: cada finca es un punto y cada municipio filtra. Debajo del mapa, la lista de nombres; a la derecha, las fincas en bloques cortos. |
| 4.8 | `#v48-es` | Zigzag editorial | Foto alta de un lado y la historia con los cafés del otro, alternando. Al bajar aparece una barra con los nombres de las fincas para saltar. |
| 4.9 | `#v49-es` | Una finca por pantalla | Cada finca ocupa una pantalla: foto grande, historia y lotes en tarjetas compactas. Unos puntos a la derecha llevan de una finca a otra. |
| 4.10 | `#v50-es` | Tienda por fincas | Los lotes primero, como en una tienda, en filas por finca. Cada finca lleva una barra fija con su foto, Seguir e Historia, y se puede ordenar por precio o por kilos. |

## Ocho ideas sobre la 4.10

Cada idea es la 4.10 con un solo cambio, para verlo por separado. Se pueden juntar varias en una sola versión.

| N.º | Dirección | Nombre | Qué cambia frente a la 4.10 |
|---|---|---|---|
| 4.10A | `#v51-es` | Compra rápida | Cada lote trae debajo de su tarjeta una fila para comprar: eliges tostado o verde y el tamaño, y lo agregas al carrito sin abrir la ficha. |
| 4.10B | `#v52-es` | Kilos a la vista | Cada lote muestra con una barrita cuántos kilos le quedan de su total y su última venta, en rojo cuando quedan pocos. La próxima cosecha pasa al final de cada finca, en gris. |
| 4.10C | `#v53-es` | Ficha de catación | Cada lote muestra su ficha de catación: puntaje de ejemplo, variedad, proceso y altura en etiquetas, y las notas en taza, con una foto más baja. |
| 4.10D | `#v54-es` | Una sola barra | La tira de fincas y la barra de cada finca se vuelven una sola barra fija y delgada: la finca que lees, Historia, Seguir y el paso a otra finca. Así se ven más lotes. |
| 4.10E | `#v55-es` | Filtros a la vista | Los filtros quedan abiertos bajo el buscador, cada uno con los lotes que puedes comprar hoy, más «Solo disponibles» y tus filtros activos con «Borrar filtros». |
| 4.10F | `#v56-es` | Todos los lotes | Junto a «Ordenar por», eliges «Por finca» (como en 4.10) o «Todos los lotes»: una sola vitrina con cada lote y su finca, ordenada entera por precio o por kilos. |
| 4.10G | `#v57-es` | Comparar lotes | Cada lote trae una casilla «Comparar». Eliges hasta 3, aparece una barra abajo y los ves lado a lado: precio, kilos, puntaje, variedad, proceso, altura y notas. |
| 4.10H | `#v58-es` | Confianza a la vista | Encima de los lotes, una franja dice las tres reglas de compra y lleva a «Cómo funciona»; la barra fija de cada finca muestra en cuánto suele confirmar, sus ventas y desde cuándo vende. |

Para inglés, cambia `-es` por `-en`. La página de un lote es `#v34-es/lote/<id>`; con formato y tamaño, `#v34-es/lote/<id>/green/k5`. Al volver de un lote, la página queda donde estaba y con la misma búsqueda.

## Cinco opciones de herramientas en paneles (4.11 a 4.15)

Las cinco parten de la 4.10 y siguen el orden pedido: primero **la barra con las funciones** (cada una con su ícono y su nombre), después **la tira de fincas** (para saltar a una, ver todas y volver arriba) y, en cada finca, **primero el caficultor y después sus lotes**. Cada función se abre en un panel **dentro de la misma página**, sin salir de ella, como el comparador de la 4.10G. Cambian en la computadora y en el celular.

Las funciones, en este orden: Buscar y filtrar, Compara tus cafés, Encuentra tu café, Escanea tu bolsa, Tu diario de taza, Calcula tu receta, Cómo comprar y Todas las fincas. Escanear y el diario son de prueba: no abren la cámara ni guardan en una cuenta.

| N.º | Dirección | Nombre | Cómo se ven las funciones |
|---|---|---|---|
| 4.11 | `#v61-es` | Barra arriba | Bajo el título, una barra blanca con el buscador y las funciones; debajo, la tira de fincas. Al bajar, las dos quedan fijas y cada función abre un panel que baja de la barra. En el celular, íconos redondos que se deslizan. |
| 4.12 | `#v62-es` | Barra abajo, como app | La barra empieza bajo el título y, al bajar, pasa abajo como en una app; los paneles suben desde abajo. En el celular, cinco pestañas abajo (Buscar, Fincas, Comparar, Encuentra y «Más»). |
| 4.13 | `#v63-es` | Herramientas al costado | En la computadora, una columna fija a la izquierda; cada herramienta se abre en un panel al lado y las fincas siguen a la vista. En el celular, una fila con el buscador y «Herramientas», y paneles con «← Volver». |
| 4.14 | `#v64-es` | Paneles en la página | Una barra fija de dos filas (funciones y tira de fincas). Cada panel se abre dentro de la página, debajo de la barra, y corre las fincas hacia abajo sin oscurecer nada. En el celular, «Funciones» abre una cuadrícula de íconos. |
| 4.15 | `#v65-es` | Pestañas | Pestañas con ícono bajo el título. «Fincas» es la página de siempre; cada otra pestaña pone su función en el lugar de las fincas. En el celular, pestañas que se deslizan y quedan fijas arriba. |

Las cinco usan las mismas piezas de `js/herr.js` (íconos, nombres, contenido de cada panel, casilla «Comparar» y memoria de lo elegido), así que solo cambia dónde está la barra y cómo se abre cada panel.

## Cinco opciones con las fincas en grande y un buscador discreto (4.16 a 4.20)

Responden a lo que se dijo de las anteriores: gusta más la 4.10, con las fincas en fotos grandes, y también tener buscador, pero uno normal que no invada. Las cinco tienen las mismas funciones que 4.11 a 4.15; cambia dónde viven. Cambian en la computadora y en el celular.

| N.º | Dirección | Nombre | Dónde están el buscador y las funciones |
|---|---|---|---|
| 4.16 | `#v66-es` | Buscador y un botón | Un campo de búsqueda con los filtros adentro y un solo botón, «Herramientas», que abre una lista corta con íconos. El mismo botón queda en la tira de fincas al bajar. |
| 4.17 | `#v67-es` | Buscador que sugiere | Solo el buscador. Al tocarlo muestra las fincas y las funciones; al escribir, las fincas y los cafés que coinciden, con su precio. En el celular, las fincas van en un mosaico de dos columnas. |
| 4.18 | `#v68-es` | Enlaces bajo las fotos | Las funciones son enlaces con ícono en una línea bajo las fotos. En la computadora se abren ahí mismo; en el celular suben desde abajo. |
| 4.19 | `#v69-es` | Fincas primero | Las fotos abren la página, más grandes que en las demás; después, encima de los lotes, una línea con el buscador, el orden y las funciones como íconos. |
| 4.20 | `#v70-es` | Solo lo necesario | El buscador es una línea fina junto al título. «Encuentra tu café» está junto a las fotos, «Comparar» aparece al marcar un lote y el resto cierra la página. |

Lo que se afinó en las cinco: fotos de finca verticales y más grandes, con la sombra solo detrás del texto; «Fincas / Caficultores» como dos pestañas de texto; el orden como palabras, sin caja; una sola tira delgada (50 px) al bajar, sin botones negros; «Comparar» como casilla sencilla, y un botón flotante que solo aparece cuando hay algo elegido. Cada función se abre en un único panel: desde la derecha en la computadora y desde abajo en el celular.

Comparten `js/grande.js` (medidas, tira, lista, panel y foco); cada archivo de versión solo decide dónde va cada pieza.

## La 04 afinada (`#v71-es`)

La forma 4, con lo que se pidió después de volver a escogerla. Cambia en el celular y en la computadora.

- **Selector Fincas / Caficultores**: una pastilla que se desliza, con un ícono de finca y uno de caficultor que se animan al escogerlos. Las fotos giran y el selector no se mueve de su sitio. Con «reducir movimiento» activado no hay animación.
- **Filtros**: en el celular suben desde abajo en un panel; en la computadora se abren bajo la barra. Se agregan «Solo café disponible hoy», sabor y precio a los de proceso, municipio y variedad. Cada opción dice cuántos lotes deja y la que no deja ninguno se apaga.
- **Tres herramientas propias de esta página**: comparar fincas, comparar lotes y próximas cosechas. Se escoge un dato (precio, kilos, puntaje, altura o tiempo de confirmación) y la lista se ordena con lo que más destaca primero; con dos elegidos (tres en la computadora) se ven lado a lado. Las cantidades van en barras desde cero; el puntaje y la altura, como un punto en una escala con sus extremos escritos.
- **Página de cada finca** (`#v71-es/finca/miraflores`): quién la trabaja, sus datos, su café de hoy y su **bitácora**, entradas cortas con una foto (`#v71-es/finca/miraflores/tres-pasadas`). Reemplaza al desplegable «Conoce Finca…»: ahora es una tarjeta con lo último que contó la finca. Las entradas son de ejemplo y la página lo dice; las de Miraflores dicen «Texto por confirmar».

## Tres propuestas más livianas (A, B y C)

Parten de la forma 4 y quitan lo que la 04 afinada había sumado a la página: título y texto de entrada, buscador y filtros abiertos, tarjetas de fincas, botones de comparar y ficha de datos de cada finca. Cambian en el celular y en la computadora.

| | Dirección | Nombre | El selector Fincas / Caficultores | Primera bolsa de café, a 390 px de ancho |
|---|---|---|---|---|
| A | `#v72-es` | El título es el selector | Las dos palabras son el título; una raya pasa de una a otra. Las fincas van en círculos. | 796 px desde arriba |
| B | `#v73-es` | La foto se voltea | Va encima de cada foto, que se voltea como una carta. Cada finca es una tarjeta. | 782 px |
| C | `#v74-es` | Finca en grande | Pequeño: se abre el lado escogido y el otro queda en ícono. La foto va de lado a lado, con el nombre y el café encima. | 766 px |

En la 04 afinada esa primera bolsa está a 1352 px.

- **Un solo botón** abre un panel con todo: buscador, sabor con íconos, precio, «Más filtros» (proceso, municipio y variedad) y las tres herramientas de comparar. En el celular sube desde abajo; en la computadora sale por el lado.
- **Tarjetas más cortas**: nombre, a qué sabe, precio y kilos. Lo que aún no se puede comprar va en una línea.
- Con un filtro puesto, las fincas que pueden vender ese café van primero, y arriba dice cuántas quedan y qué se escogió.
- Las páginas de finca, el comparador y la compra son los mismos de la 04 afinada.

## La D: cada cosa con su nombre (`#v75-es`)

Al dueño no lo convencieron A, B ni C. En vez de adivinar otra vez, seis **compradores simulados** (agentes de inteligencia artificial, no personas) recorrieron las tres en un celular, cada uno con un personaje y una meta, viendo solo capturas de pantalla. Con lo que mostraron se armó una sola versión, y otros seis la recorrieron con las mismas tareas. El método y los encargos están en `pruebas/simulacion/`.

| Lo que mostró la primera ronda | En la D |
|---|---|
| Sabor, buscador y comparador estaban detrás de un botón con una lupa, sin nombre. Los seis lo tocaron adivinando, y la cabecera del sitio ya tiene otra lupa. | **Comparar** y **Buscar y filtrar** van escritos con palabras, y los cinco sabores («¿A qué quieres que sepa?») están en la primera pantalla. |
| Las dos palabras grandes de la A se entendieron; el interruptor sobre la foto (B) y el ícono (C), no. La barra fija no traía el cambio de vista: tres subieron toda la página para cambiar. | **Fincas** y **Caficultores** arriba, con su ícono, y también en la barra que sigue al bajar. |
| El aro de «café nuevo» de la A se leyó como «finca elegida». | Una etiqueta que dice **Nuevo**. |
| Las fincas sin retrato salían con una silueta gris y la página parecía sin terminar. | La foto de la finca con el aviso **Retrato por subir**; nunca una silueta. |
| El tercer café de una finca quedaba cortado a un lado. | En el celular los cafés van en dos columnas; si sobra uno, ocupa todo el ancho. Las cinco fincas caben arriba sin deslizar. |
| «9 cafés» arriba y «12 lotes» en el filtro; rangos de precio que no sirven para un tope de 22; al filtrar por un sabor, la tarjeta mostraba otras notas y el café quedaba debajo de la foto grande. | Siempre dice **cafés**. El precio es un tope (hasta 18, 20, 22 o 25). Con un filtro, la finca se encoge a una línea y el café queda arriba, empezando por la nota pedida. El conteo separa los cafés de hoy de los agotados o por llegar. |
| En el filtro, proceso y variedad estaban dentro de «Más filtros». | Proceso, variedad y municipio están a la vista en el panel. |

En la barra que sigue al bajar, el celular muestra la finca que se va leyendo; al tocarla sale la lista de todas, con municipio, cuántos cafés tiene hoy y desde qué precio. En la computadora siguen las fincas una al lado de otra.

**Segunda ronda, mismas tareas** (antes: la versión en que cada uno hizo su tarea larga):

| Comprador simulado | Antes | En la D |
|---|---|---|
| Laura: un café cítrico de máximo 22 dólares | 17 pasos (A) | 9 |
| Andrés: el más barato de una finca que le recomendaron | 11 (B) | 9 |
| Marta: conocer a la familia antes de comprarle | 8 (C) | 10 |
| Diego: comparar precio y kilos, y dos cafés lado a lado | 20 (B) | 15 |
| Sofía: primera visita, sin buscar nada | 14 (C) | 13 |
| Camilo: 10 kilos de café verde | 11 (A) | 9 |

En total, 81 pasos antes y 65 ahora; deslizaron la pantalla 35 veces antes y 24 ahora. La facilidad pasó de 3,8 (promedio de A, B y C) a 4,2 sobre 5, y los seis dijeron que la D es más clara que la A (vieron primero la D, y eso puede inclinar la comparación). Las ganas de comprar casi no cambiaron (3,4 y 3,5): lo que las frena está abajo.

Después de esa ronda se corrigieron cuatro cosas pequeñas: el botón del hero dice «Ver los cafés» en la D (en las demás sigue «Ver lotes»); el conteo dice «agotados o por llegar» en vez de «no disponibles»; la ficha de la finca dice «Suele confirmar en 6 h» (las 24 horas son el plazo máximo); y al cambiar de vista desde la barra, la finca que se va leyendo sube al tope para que se note el cambio.

**Lo que siguió estorbando y no se tocó aquí:**

- Las palabras de la página del café: «lote», «café verde», «usa 401 g del verde», «cada lote se paga aparte», «retención». Esa caja de compra pasó por la auditoría; reescribirla es una decisión aparte.
- El costo del envío y el total antes de pagar (hoy solo hay una frase con el tiempo de envío a Estados Unidos).
- Volver a la lista desde la página de un café sin subir, y añadir al carrito desde la lista o desde el comparador.
- El café verde por kilo no se ve desde la lista; hay que abrir un café.
- Contenido que depende del dueño: retratos de verdad, el nombre y la historia de cada familia y cuánto de cada bolsa le llega.

## La E: la D pulida en tres rondas (`#v76-es`)

Al dueño le gustó la D, salvo la sección que queda entre las fincas y la lista (la pregunta de sabor, «Buscar y filtrar», los cinco sabores y el conteo), y pidió íconos en lugar de palabras en la barra que sigue al bajar. Se hizo un bucle de tres rondas con **compradores simulados** (agentes de inteligencia artificial, no personas): cuatro propuestas de esa sección, las dos mejores afinadas y una sola, probada contra la D. Fueron 12 personajes y 32 recorridos en un celular de 390 px. Las propuestas intermedias no se guardaron: quedan la E y, para comparar, la D. Los encargos están en `pruebas/simulacion/encargos.md`.

| Ronda | Qué se comparó | Qué mostró |
|---|---|---|
| 1 | Cuatro propuestas, 16 recorridos: (1) los sabores como palabras en una fila; (2) un buscador a la vista; (3) el conteo como título de la lista; (4) los sabores en círculos como las fincas, con los rótulos «Por finca» y «Por sabor». | La 4 fue la más clara para los cuatro compradores y la 1 la más limpia para los cuatro; la 3, la menos clara para los cuatro. Pasaron la 1 y la 4. |
| 2 | Dos finalistas, 8 recorridos: A, la 1 con un rótulo y el botón «Buscar y filtrar»; B, la 4 compacta con el botón «Precio y filtros». | La B fue la más clara para los cuatro y la A la más limpia para los cuatro; dos se quedaban con cada una. «Precio y filtros» decía mejor dónde poner un tope de precio (4 de 4) y «Buscar y filtrar» dónde buscar por nombre o variedad (4 de 4). |
| 3 | La E contra la D, 8 recorridos, la mitad empezando por cada una. | Los cuatro se quedaron con la E. Con los mismos encargos: 42 pasos en la D y 34 en la E; 22 deslizadas y 12; facilidad 3,5 y 4,5 sobre 5. |

**Lo que cambia frente a la D:**

- La sección es una franja baja: el rótulo **Por finca** sobre los círculos, el rótulo **Por sabor** con los cinco sabores como palabras y un solo botón, **Buscar, precio y filtros**, que abre el mismo panel. En el celular mide 136 px de alto (172 en la D) y el primer café empieza 32 px más arriba.
- La barra que sigue lleva las dos vistas como **íconos en una cápsula**; cada uno conserva su nombre para lectores de pantalla.
- El botón del panel dice el mismo número que la página, los cafés que se pueden comprar hoy: «Ver 3 cafés» y «3 cafés hoy · 1 agotado o por llegar». En la D el botón sumaba también los agotados.
- Después de «Ver N cafés» la página queda en la franja, completa bajo la barra, con el conteo y las etiquetas a la vista. Mientras el botón de filtros de la página se ve, la barra guarda el suyo; cuando no, lo muestra con el número de filtros.
- Un sabor solo se marca con su pastilla oscura y se quita con otro toque; junto a otros filtros sale también como etiqueta.
- Con un sabor elegido, las notas de la tarjeta conservan su orden y llegan hasta la nota que coincide. En la D se reordenaban; a tres compradores los confundió, y una creyó que era otro café.
- Los círculos de las fincas no cambian de tamaño cuando un filtro deja menos fincas; en el celular los nombres caben en una línea y las fotos quedan en el margen de la página.
- En la vista de caficultores, la lista para saltar dice la familia, su finca, cuántos cafés tiene hoy y desde qué precio.
- En el panel, el ícono del sabor elegido ya no queda blanco sobre crema. Pasaba también en A, B, C y D; se corrigió en `js/ligera.js`.

**Lo que los compradores simulados siguieron señalando:**

- Los íconos de la barra: los ocho compradores de las rondas 2 y 3 los entendieron «a medias» (los reconocieron por haberlos visto arriba junto a las palabras) y preferirían palabras. Se dejaron íconos porque así lo pidió el dueño; la decisión es suya.
- La E les pareció más sobria que la D: a los cuatro de la ronda 3 les resultaron más cálidos la pregunta «¿A qué quieres que sepa?» y los dibujos de los sabores.
- «Retrato por subir» y nombres como «Familia de El Mirador» se leen como página sin terminar. Falta el contenido real de cada finca.
- El texto que se transparenta detrás de la cabecera y el selector ES/EN sobre la foto son de la plantilla del sitio; no se tocaron.

## Diez versiones sobre la E (E1 a E10)

El dueño pidió diez versiones más. Todas parten de la E y cada una cambia **una sola cosa**, para que se puedan comparar y también combinar. En esta ronda no hubo compradores simulados: se compararon con las mismas medidas.

| N.º | Dirección | Nombre | La idea | Celular: largo / primer café | Computadora: largo / primer café |
|---|---|---|---|---|---|
| E | `#v76-es` | La D afinada | El punto de partida. | 3.762 / 671 | 3.393 / 497 |
| E1 | `#v77-es` | Un solo selector | La misma cápsula Fincas / Caficultores arriba y en la barra. Al bajar, la palabra queda solo en la vista activa; en 320 px, solo íconos. | 3.768 / 677 | 3.397 / 501 |
| E2 | `#v78-es` | La pregunta | «¿A qué quieres que sepa?» con cinco dibujos y una respuesta: cuántos cafés, en cuántas fincas y desde qué precio. | 3.803 / 713 | 3.446 / 549 |
| E3 | `#v79-es` | En una frase | «Quiero un café que sepa a chocolate, de hasta US$20»: lo subrayado se toca y se escoge ahí mismo. | 3.797 / 706 | 3.410 / 514 |
| E4 | `#v80-es` | Una tarjeta por finca | Foto, nombre y cafés de cada finca en una tarjeta blanca sobre fondo cálido; en la computadora, de a dos. | 3.692 / 692 | 2.730 / 861 |
| E5 | `#v81-es` | Se abre al tocar | Cada finca es una foto ancha con sus cafés y su precio desde; la primera viene abierta y las demás se abren ahí mismo. «Abrir todas». | 1.652 / 597 | 1.907 / 722 |
| E6 | `#v82-es` | La carta | Una línea por café: bolsa pequeña, a qué sabe y el precio en columna a la derecha. | 3.053 / 644 | 2.413 / 482 |
| E7 | `#v83-es` | A la mano | En el celular y la tableta, la barra abajo, con ícono y palabra. Desde 1024 px, una columna fija a la izquierda con vistas, fincas, sabores y búsqueda. | 3.762 / 671 | 4.655 / 505 |
| E8 | `#v84-es` | La montaña | Cada finca a su altura sobre la montaña, con sus metros. Con un sabor elegido, las que no lo tienen se apagan; con más de cinco fincas quedan solo las que lo tienen. | 3.831 / 741 | 3.489 / 592 |
| E9 | `#v85-es` | Fincas en grande | Las fincas en fotos grandes para escoger; la lista de abajo no repite la foto y va directo a los cafés. | 2.867 / 769 | 2.336 / 585 |
| E10 | `#v86-es` | La foto se queda | En la computadora, una foto fija a la izquierda que cambia con la finca que se lee; en el celular, los cafés suben sobre la foto. | 3.918 / 716 | 3.422 / 495 |

Medidas en píxeles, con las 5 fincas de ejemplo, a 390 y a 1280 px de ancho. «Largo» va del inicio de la sección al final de la lista; «primer café», del inicio de la sección a la primera bolsa. En la E7 se cuenta también el margen de 30 px que tiene adentro en la computadora.

**Lo que se cuidó en las diez:**

- Nunca hay dos filas de fincas ni dos botones de filtros completos a la vez. Desde 768 px, la barra espera a que la fila de fincas quede atrás; en el celular nombra una sola finca y entra antes.
- La finca marcada en la barra es la que se está leyendo, también con un filtro puesto o cuando están cerradas y son bajas (E5). Con dos por fila (E4) se marcan las dos, y si tocas una, solo esa.
- Con 50 fincas, la montaña y las fotos se deslizan de lado y la columna de la E7 tiene su propio desplazamiento.
- Lo que se escribe en el buscador se muestra como texto y nunca se ejecuta.

**Por decidir:** la E5 se parece a la forma 3, que el dueño dejó a un lado: esconde los cafés de cuatro fincas hasta tocarlas. La E8 necesita la altura real de cada finca. En la E7, la barra de abajo tendría que convivir con cualquier otro botón flotante de la tienda.

La base común pasó de `v/v76.js` a `js/pulida.js`; la E se dibujó igual que antes, salvo dos arreglos: un resultado solo ya no se aprieta en la computadora y «Comparar» mide 44 px también en 320 px.

### Afinado y revisión de E1 a E10 (25-12)

El dueño pidió afinarlas. Primero se cuidó el acabado de cada una y después las revisaron cuatro agentes de inteligencia artificial (comportamiento, accesibilidad, aspecto y si los textos dicen la verdad); otro agente reprodujo cada aviso antes de aceptarlo. De 49 avisos quedaron **47 confirmados**, varios repetidos entre revisores. Se corrigieron 46; el de la letra muy grande, a medias (abajo). Los que estaban en la base común también se corrigieron en la E.

| Versión | Lo que se afinó o corrigió |
|---|---|
| Todas, y la E | Cerrar los filtros con la X, con Escape o tocando fuera lleva a los resultados, igual que «Ver N cafés». «Ver todos» en una finca ya no cambia el conteo de la búsqueda. Con un filtro, la barra marca la finca que se tocó. En la computadora no salen dos filas de fincas. Cambiar de vista desde la barra conserva la finca que se leía. La lista de fincas de la barra se cierra al cambiar de vista, al girar el celular y al salir con el teclado. Sin resultados no queda el rótulo «Por finca» sobre un vacío. Los círculos empiezan en el margen de la página y el texto de cada café, en el borde de su foto. Con el teclado, lo que tiene el foco no queda detrás de la cabecera ni de la barra. El conteo existe desde el principio para los lectores de pantalla. |
| E2 | La respuesta dice los cafés y el precio de lo que se buscó, y un lector de pantalla también oye el precio. Sin resultados sugiere algo que sí se puede hacer. Los cuadros de sabor toman el ancho de su palabra. |
| E3 | Las opciones se traen a la vista al abrirse, y se cierran al girar o al salir con el teclado. Las dos palabras ya no se enciman. Con dos sabores puestos, tocar uno lo deja solo. |
| E4 | La línea de la próxima cosecha va al pie de la tarjeta. Margen a los lados en tableta. Una última tarjeta sola ocupa todo el ancho. |
| E5 | En la computadora los retratos van a la derecha, con el sombrero y las caras completos. La sombra acompaña al texto y la foto crece si el nombre es largo. «Ver los cafés» lleva a la lista de fincas también con todas cerradas. |
| E6 | Fotos más bajas en la computadora. |
| E7 | En ventanas bajas la columna se aprieta para que el buscador se vea completo. Tocar un sabor a mitad de la lista lleva a los resultados. El botón de buscar es blanco con borde, no negro. La lista de fincas cabe con el celular acostado y se cierra al girarlo. Lo que se recorre con el teclado queda encima de la barra, también con la barra de versiones del prototipo a la vista. |
| E8 | La montaña se queda cuando no hay resultados, con cinco fincas o menos. Los nombres apagados se leen. El rótulo de los metros cabe en 320 px. Con muchas fincas y una búsqueda que deja pocas, la montaña ya no sale cortada. |
| E9 | Una finca fuera de la búsqueda ya no dice «hoy no hay». Los nombres apagados se leen. En la computadora, las fincas con uno o dos cafés llevan el texto al lado de la foto. |
| E10 | Con el celular acostado, la foto deja ver el nombre de la finca. |

Queda a medias: con la letra del celular al 130 % ya caben los nombres y los botones (alguna descripción de sabor termina en «…»), pero al 200 %, a 390 px, todavía se cortan «Caficultores», los sabores (menos en la E3) y «Ver la finca», y los nombres de los círculos se enciman.

Otros tres agentes contrastaron después cada frase de la guía y de esta sección con la página de antes y la de ahora. Encontraron dos fallos más en la E7, ya corregidos (la lista no se cerraba al girar el celular y la barra podía tapar lo que enfocaba el teclado), una medida de la E7 tomada 30 px más abajo que las demás y varias frases imprecisas.

## La D final (`#v87-es`)

El dueño volvió a la D y pidió afinarla completa, en una sola versión. Lo que no le convencía era la sección entre las fincas y la lista; antes había pedido también íconos en la barra que sigue. Se dibujaron tres salidas para la sección (círculos de color, dibujos sueltos y una franja) y quedó la de los dibujos sueltos, la más baja y la que menos repite los círculos de las fincas.

| | La D (`#v75-es`) | La D final (`#v87-es`) |
|---|---|---|
| Sección de sabores | Cinco cuadros grises, línea de conteo y una etiqueta | Los mismos dibujos sin cuadro, cada uno bajo una finca; el escogido lleva la línea de color del selector. Igual dentro del panel |
| Línea de abajo | «5 fincas · 9 cafés hoy» | «9 cafés hoy, tostados o verdes». Lo segundo se calcula: solo sale si a todos les queda verde para la bolsa más pequeña. Con más de cinco fincas dice también cuántas son |
| Al tocar un sabor | Se van unas fincas y las demás se corren | Las cinco se quedan en su sitio y las que no lo tienen se apagan. Con más de cinco, quedan solo las encontradas |
| Barra que sigue | «Fincas» y «Caficultores» en palabras | Íconos, con su nombre para lectores de pantalla |
| Computadora (desde 1.100 px) | Fincas y sabores en dos pisos | En una misma fila; al cerrar los filtros la página para mostrando el bloque entero |
| Página del café y de la finca | El regreso se pierde al bajar | El regreso queda fijo bajo la cabecera y vuelve a la misma finca |
| Títulos | «Más lotes de…», «Ver lotes» | «Más cafés de…», «Ver sus cafés» |

Medido desde el selector, en px: la primera finca pasa de 365 a 313 en el celular (390) y de 374 a 221 en la computadora (1.280); el primer café, de 685 a 633 y de 489 a 336.

Se apoya en `js/pulida.js`, así que trae lo que se corrigió en la E y en E1 a E10; por ejemplo, el botón del panel cuenta lo mismo que la página (en la D, con Caturra, decía 4 cafés y salían 3). De paso, la etiqueta «Foto de ejemplo» ya no se sale de la foto en computadoras de pantalla baja, en todas las versiones.

Con la letra del celular al 130 % caben el selector, la pregunta, los sabores y el botón, a 320 y 390 px; al 200 %, a 390 px, se sale «Caficultores».

El mismo día el dueño dijo que le gusta mucho pero no lo convence. Seis compradores simulados (agentes de inteligencia artificial, no personas) la recorrieron en el celular: los seis lograron su encargo y ningún toque falló, pero ninguno sintió que conoció a quien cultiva, cada uno usó una sola de las entradas de arriba y comprar les dio una vuelta de más. Lo que mostraron y el encargo de cinco versiones (D1 a D5) están en [`ENCARGO-D1-D5.md`](ENCARGO-D1-D5.md).

Sin hacer: el cuadro de compra conserva sus textos auditados y todavía dice «lote». Esta vez no hubo compradores simulados, ni prueba en un teléfono real.

## Cinco versiones sobre la D final (D1 a D5)

Construidas el 27-12 con el encargo de [`ENCARGO-D1-D5.md`](ENCARGO-D1-D5.md). La D final queda igual, para comparar. Lo único que cambia en las anteriores: en la ficha de la finca «Suele confirmar en» pasó a «Confirma en», porque el texto largo hacía que la página se moviera 5 px de lado en el celular (de la 04 afinada en adelante).

| | Dirección | Nombre | La idea |
|---|---|---|---|
| D1 | `#v88-es` | Con cara | La cara de quien cultiva va en un círculo sobre la foto de su finca, con su nombre y una frase; al tocarla se llega a «Quién la trabaja», en la página de la finca. En **Caficultores** las dos fotos cambian de lugar. Donde no hay retrato va el sombrero dibujado, nunca una cara inventada. |
| D2 | `#v89-es` | Historias | Cada foto redonda se abre a pantalla completa: quién es, dónde está, su frase y los cafés que tiene hoy, con precio. Se pasa de una a otra tocando, deslizando o con el teclado. |
| D3 | `#v90-es` | Tres vistas | El sabor pasa a ser la tercera palabra: **Fincas · Caficultores · Sabores**. En Sabores cada sabor es una fila con todos los cafés de hoy que saben a eso, primero los que más; «Ver los N» muestra los que no caben. Un café con dos sabores sale en dos filas. En una búsqueda hay una sola fila, sin repetidos. |
| D4 | `#v91-es` | Limpia | Dos líneas arriba y enseguida la primera finca. Sin fotos redondas ni conteo; «Ir a finca» abre la lista de todas. |
| D5 | `#v92-es` | Compra en dos toques | «Añadir» en cada café abre en la página el mismo cuadro de compra, con sus mismas reglas. Un interruptor cambia la lista entre **Tostado** y **Verde**, y el tope de precio del filtro pregunta por la bolsa o por el kilo según el caso. |

**Lo que comparten** (`js/cinco.js`): Chocolate y Panela redibujados; un sabor a la vez en la fila; cada café dice su precio tostado y verde y lleva los dibujos de su sabor; cada finca dice cuántos cafés tiene y desde cuánto; «Comparar» pasa a la barra que sigue y respeta los filtros; «2 por llegar» se toca y los reúne; en la página del café la foto ocupa menos, se dice el envío (de ejemplo) y un botón de añadir queda fijo abajo mientras el grande no se ve; se recuerdan el formato y la molienda; un solo aviso de ejemplo por pantalla; tocar la foto grande abre la finca, y el botón de atrás cierra lo que esté abierto (un panel, el carrito o la lista de fincas de la barra).

Desde el borde de la página, en px. Celular de 390 × 844 y computadora de 1.280 × 800, con las cinco fincas de ejemplo:

| | Primera finca, celular | Primer café, celular | Primera finca, computadora | Primer café, computadora |
|---|---|---|---|---|
| D final | 591 | 911 | 887 | 1.002 |
| D1 | 576 | 986 | 887 | 1.085 |
| D2 | 607 | 947 | 911 | 1.047 |
| D3 | 485 | 811 | 783 | 884 |
| D4 | 394 | 733 | 778 | 900 |
| D5 | 603 | 944 | 897 | 1.033 |

**Revisión.** Tres revisores independientes (agentes de inteligencia artificial, no personas) las recorrieron en el celular, en la computadora y con teclado y lector de pantalla. Ya corregidas, otros dos las volvieron a mirar en el celular y en la computadora. Lo que encontraron se corrigió y quedó en las pruebas, sobre todo en `pruebas/revision.js`.

**Lo que no resuelve el diseño:** solo Miraflores tiene retrato, así que la D1 y la D2 quedan a medias sin fotos, nombres y una frase de cada familia. Faltan también el costo real del envío y decidir si quien compra una bolsa debe ver los kilos de verde.

## Reglas de compra que cumplen todas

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
| `js/idea.js` | Las piezas que comparten todas las versiones: retratos, interruptor Fincas / Caficultores, bloque de la finca, buscador, filtros y «Ver más». |
| `js/data.js` | Fincas y lotes de ejemplo, en español e inglés. |
| `js/jmb.js`, `js/jmt.js` | Copias del menú de teléfono y del menú de tableta del sitio, con la categoría nueva. El comentario inicial de cada archivo lista los cambios. |
| `js/herr.js` | Las herramientas de las opciones 4.11 a 4.15: íconos, nombres y el contenido de cada panel. Cada opción decide dónde va la barra y cómo se abre el panel. |
| `js/grande.js` | La base de las opciones 4.16 a 4.20: fotos grandes, buscador, tira delgada, lista de herramientas y panel. Usa el contenido de `js/herr.js`. |
| `js/finca.js` | Las piezas de la 04 afinada: íconos y selector animado, filtros, comparador, próximas cosechas, bitácora y página de cada finca. |
| `js/ligera.js` | La base de las propuestas A, B y C, de la D y de la E: panel de búsqueda, tarjetas cortas, resultados y tira de fincas. Usa las piezas de `js/finca.js`. Cada versión puede cambiar el panel, la tira, el conteo y lo que pasa al cambiar de vista. |
| `js/pulida.js` | La base de la E y de sus diez versiones: `DT.pulida({…})` recibe solo lo que cambia (selector, sabores, filas de fincas, tarjeta, barra, estilos). |
| `js/dfinal.js`, `js/cinco.js` | La base de la D final y, encima de ella, la de D1 a D5: `DT.cinco({…})` recibe solo la idea de cada una. |
| `js/manifest.js` | Lista de versiones (nombre y descripción de cada una). |
| `v/vNN.js` | Una versión por archivo: `v34` es la forma 4, `v41` a `v50` son sus versiones 4.1 a 4.10, `v51` a `v58` son las ideas 4.10A a 4.10H sobre la 4.10, `v61` a `v65` son las opciones de herramientas 4.11 a 4.15, `v66` a `v70` son las opciones 4.16 a 4.20, `v71` es la 04 afinada, `v72` a `v74` son las propuestas A, B y C, `v75` es la D, `v76` es la E, `v77` a `v86` son sus versiones E1 a E10, `v87` es la D final y `v88` a `v92` son D1 a D5. |
| `img/` | Fotos del sitio que usa la página (`img/m/` son las de teléfono). |
| `pruebas/` | Pruebas automáticas. |
| `pruebas/simulacion/` | El «teléfono» de los compradores simulados, sus instrucciones y sus encargos. |

## Qué es de ejemplo

- **Fincas**: Finca Miraflores es real. Las otras cuatro son de ejemplo.
- **Retratos**: solo hay retratos de dos fincas. Las demás muestran «Retrato por subir» sobre la foto de su finca.
- **Compradores**: los de `pruebas/simulacion/` son simulados con inteligencia artificial. Sus números sirven para comparar versiones entre sí, no para predecir ventas.
- **Bolsas**: el sitio solo tiene dos fotos de producto publicadas; se repiten en todos los lotes con la nota «Foto de ejemplo».
- **Precios, kilos, fechas de cosecha y descripciones**: de muestra, marcados en la página.
- **Bitácora de las fincas**: textos y fotos de muestra, marcados en la página.

## Pruebas

Necesitan Node y Playwright (`npm install` dentro de `pruebas/`), con el servidor local abierto.

```bash
cd pruebas
node humo.js                 # el recorrido del comprador en cada versión
node compra.js http://127.0.0.1:8765 v34   # reglas de compra en una versión
node teclado.js              # el mismo recorrido solo con teclado, a 1440 px
node navegacion.js           # buscador, filtros, «Ver más» y la navegación entre fincas de cada versión, con 5 y con 50 fincas
node cabecera-y-menus.js     # cabecera, menús, buscador y pie
DT_PARTE=menus DT_LANGS=es node cabecera-y-menus.js   # la misma por partes (menus o versiones; es o en), para correrlas a la vez
node movil.js v61            # en el celular (360 y 390 px): cada función de 4.11 a 4.15 abre y cierra su panel, la tira de fincas y el comparador
node grande.js v66,v67       # 4.16 a 4.20 de 320 a 1440 px: cada función, la lista, las sugerencias, la tira, el comparador y 50 fincas
node afinada.js              # la 04 afinada, de 320 a 1440 px en los dos idiomas: selector, filtros y sus cantidades, herramientas y páginas de finca
node ligera.js 390 v72,v73   # las propuestas A, B y C: selector, panel, resultados, tarjetas y tira; sin datos, de 320 a 1440 px
node ordenada.js 390 v75     # la D: nombres a la vista, fincas y cafés enteros, sabor, cambio de vista, barra, panel, comparador y 50 fincas; de 320 a 1440 px
node pulida.js 390 v76       # la E (y con v87 la D final, y con v88, v89 y v92 las D1, D2 y D5): la franja de sabores, la barra con íconos, un mismo número en el panel y en la página, dónde queda la página después de filtrar y la lista para saltar; de 320 a 1440 px
node variantes.js 390,1280   # E1 a E10, con 5 y con 50 fincas: lo que comparten con la E y la idea de cada una; de 320 a 1440 px
node acabado.js 390,1280     # la E y E1 a E10: que se lea el texto sobre las fotos (mide los píxeles de atrás), márgenes y bordes parejos
node hallazgos.js 1,2,3,4    # una comprobación por cada fallo que confirmó la revisión del 25-12, en cuatro partes
node final.js 390,1280       # la D final: sabores bajo las fincas, fincas que no se mueven, el regreso a la vista, la línea de «tostados o verdes» y los títulos; de 320 a 1440 px
node cinco.js 390,1280 v88   # D1 a D5: los trece arreglos que comparten y, desde cinco/vNN.js, lo que promete cada una; de 320 a 1920 px
node revision.js 390,1280    # D1 a D5: lo que encontraron los cinco revisores, para que no vuelva
bash todas.sh                # todas; deja el resumen en salida/resumen.txt
```

Las pruebas toman la lista de versiones de `js/manifest.js`; con `DT_FORMS=v34,v41` se limitan a algunas. Como cada versión pone la navegación entre fincas en otro lugar (fila de retratos, columna, mapa, pestañas, puntos), las pruebas buscan los botones de finca (`[data-i-farm]`) fuera de los bloques de finca en vez de un selector fijo (`pruebas/forma4.js`).

En 4.11, 4.13, 4.14 y 4.15, `cabecera-y-menus.js` marca un fallo esperado en el celular: después de «Ver lotes» el primer lote queda a unos 205 px del borde y la prueba pide 160 o menos. El lote se ve entero y recibe el foco; queda más abajo porque la barra de funciones y la tira de fincas quedan fijas bajo la cabecera.

La página de atrás se queda quieta mientras hay un panel abierto. Los estilos del sitio (`html, body { overflow: clip visible !important }`) anulaban ese bloqueo en todas las versiones; ahora `js/herr.js` lo pone con prioridad y `pruebas/grande.js` mira el valor que de verdad aplica el navegador.

## Lo que cambia frente al sitio de hoy

- **Sexto enlace en el menú**: «Comercio directo» / «Direct Trade», en el menú de teléfono, de tableta y de escritorio, en el buscador del teléfono y en el pie.
- **Menú de tableta de 768 a 1279 px** (hoy llega a 1024 px). Con seis enlaces, el menú horizontal no cabe en una fila por debajo de 1280 px.
- **Menú de escritorio en una fila desde 1280 px**: entre 1280 y 1439 px los enlaces ceden margen poco a poco.
- **Buscador del teléfono**: la palabra resaltada ya no se separa del resto del nombre.
- **Foto de la tarjeta de Trazabilidad** en el menú de teléfono: se usa otra foto del sitio, porque la actual lleva la marca de agua de un tercero.

El detalle de cada cambio y sus medidas está en la sección G de la auditoría (`docs/comercio-directo/AUDITORIA.md`, en la rama de la auditoría).
