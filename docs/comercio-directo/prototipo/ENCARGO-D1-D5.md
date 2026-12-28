# Encargo · cinco versiones sobre la D final (D1 a D5)

Fecha: 27-12-2026. Este archivo es público: sin datos personales, enlaces privados ni credenciales.

## 1. Qué pidió el dueño

Sobre la D final (`#v87-es`): **«Me gusta mucho esta versión pero la verdad no me convence»**. Pidió analizar comportamientos, sacar mejoras claras y dejar escrito el encargo de **cinco versiones**, para construirlas después.

No dijo qué es lo que no lo convence. Por eso este encargo no adivina: parte de lo que mostraron seis recorridos simulados y propone cinco apuestas distintas, cada una con una idea grande y visible en la primera pantalla del celular.

## 2. Cómo se analizó

- **Seis compradores simulados** recorrieron la D final en un celular de 390 px. Son agentes de inteligencia artificial, no personas: cada uno con un personaje y un encargo, y solo ven capturas de pantalla. Encargos: un regalo sin saber de café, café verde para una tostadora, conocer a quien cultiva, el más barato con prisa, volver por un café ya visto, y hojear un minuto sin intención de comprar.
- 90 pasos en total. Los seis lograron su encargo. **Ningún toque quedó sin efecto y ninguno cayó fuera de un control.** La página funciona; lo que falla es otra cosa.
- Medidas en la página y una revisión pantalla por pantalla (celular y computadora).

## 3. Lo que mostraron

| # | Hallazgo | Cuántos de 6 |
|---|---|---|
| 1 | **«No conocí a nadie.»** La portada promete «Conoce a quien cultiva tu café» y la lista muestra paisajes: sin cara, sin nombre de persona, sin una frase. Fue «la única cosa que cambiaría» para tres. Un retrato vacío («Retrato por subir») baja la confianza. | 6 |
| 2 | **Arriba hay demasiado antes del primer café.** Cada uno usó **una sola** de las entradas (dos un sabor, dos una foto redonda, uno «Buscar y filtrar», una «Caficultores») e ignoró las demás. En la primera pantalla no hay ningún precio. | 6 |
| 3 | **«Comparar» sobra arriba.** Cinco lo ignoraron al llegar y cuatro dijeron que ahí sobra. Quien lo usó tuvo que volver hasta arriba, y no respetó sus filtros ni mostró el sabor. | 6 |
| 4 | **No se entiende qué cambia entre Fincas y Caficultores** hasta tocarlo. Cuatro lo dijeron y una dudó de si servía. | 5 |
| 5 | **Dos dibujos de sabor no se leen:** Chocolate «parece una ventana» y Panela «no se adivina». Manzana, cítrico y flor, sí. La palabra tiene que quedarse. | 6 |
| 6 | **Las bolsas se ven iguales** y no ayudan a distinguir un café de otro. | 6 |
| 7 | **«Quedan 212 kg» confunde** a quien compra una bolsa («¿me mandan verde?»). Al tostador le falta lo contrario: el precio del verde por kilo en la lista. | 6 |
| 8 | **Comprar da una vuelta de más.** En la página del café la foto llena la pantalla y hay que bajar para ver el botón; la tarjeta no deja añadir. Desde la tarjeta son 3 toques y una o dos deslizadas. | 4 |
| 9 | **Los avisos de «ejemplo» se sienten a medio hacer** por lo repetidos. (Son obligatorios en el prototipo; se pueden decir una vez por pantalla.) | 6 |
| 10 | **No se sabe cuánto cuesta el envío** hasta el final. Dos dijeron que por eso no comprarían por impulso. | 2 |
| 11 | **Los cafés por llegar no se pueden ver juntos.** Hubo que recorrer casi toda la lista. | 1 |

Fallos concretos que aparecieron:

- **La molienda se pierde.** Se marca «Molido», se visita la finca, se vuelve, y el café está otra vez «En grano» sin aviso. Es un error y se corrige en todas las versiones (`js/dt.js`: `grind: same ? page.grind : 'whole'`).
- El formato «Verde» no se recuerda al abrir el siguiente café.
- Con Fruta y Cítrico marcados quedaron «9 cafés», los mismos del inicio: entre los dos cubren todo, y pareció que el filtro no hacía nada.
- «Nuevo» en una foto redonda no dice si es la finca o un café (es un café: `I.isNew`).
- Tocar una foto redonda con «Nuevo» hizo esperar «una historia tipo Instagram»; solo baja la página.
- En la página del café, en el celular, el botón ES/EN queda flotando junto a la barra de volver.
- En el carrito la miniatura es un paisaje y no la bolsa (revisar; el texto del carrito no se toca).

Medidas de la D final:

| | Celular (390 × 844) | Computadora (1.280 × 800) |
|---|---|---|
| Portada | 260 px | 640 px |
| Selector, círculos y sabores | 313 px | 221 px |
| Empieza la primera finca | 591 px | 887 px (bajo el pliegue) |
| Empieza el primer café | 911 px (fuera de la primera pantalla) | 1.002 px |
| Controles antes del primer café | 19 | 23 |

## 4. Lo que hay que conservar

Lo nombraron los compradores y coincide con lo que el dueño ha dicho que le gusta:

- Las **fotos grandes** de las fincas y los nombres en letra alta. La finca primero y después sus cafés.
- Las bolsas ilustradas y los dibujos de sabor (con su palabra).
- La **barra que sigue**, con íconos y la lista desplegable de fincas («muy cómoda», «me salvó»).
- La pregunta de sabor: tocar Chocolate y ver enseguida cafés con sabor y precio.
- El tope de precio del panel y su botón «Ver 3 cafés». La etiqueta «Últimos kilos». Las filas delgadas para agotado y próxima cosecha.
- Volver y quedar donde uno iba. «Todas las fincas» siempre a la vista.
- El selector con íconos y animación (pedido expreso del dueño).

## 5. Arreglos comunes («D final +»)

Van en las cinco. Son pequeños, salen directo de los hallazgos y no cambian el carácter de la D. Se hacen como opciones de `DT.pulida` (o una capa nueva encima), para que **la D final y las anteriores queden como están**; solo el error de la molienda se corrige para todas.

1. **Dibujos legibles.** Redibujar Chocolate (una tableta que se reconozca: con una esquina partida) y Panela (el bloque en forma de cono truncado, como se vende). Mismo trazo que los demás. La palabra se queda.
2. **Un sabor a la vez en la fila de la página;** tocar otro lo reemplaza y tocar el mismo lo quita. La línea de conteo dice el resultado en palabras: «6 de 9 cafés saben a fruta». En el panel se pueden sumar varios.
3. **Tarjeta sin dudas de tostado o verde.** «US$20 · bolsa tostada de 340 g» y, debajo, «Verde: US$26 el kilo · quedan 96 kg». Ya no «Quedan 96 kg» a secas. «Últimos kilos» se queda.
4. **El sabor dibujado en cada tarjeta:** los mismos dibujos de arriba, junto a las notas. Distingue bolsas iguales y enseña los dibujos.
5. **Cada finca dice cuántos cafés y desde cuánto:** «2 cafés hoy · desde US$20» en su encabezado. Así hay un precio en la primera pantalla.
6. **Página del café en el celular:** la foto más baja, para que título, precio y formato se vean al abrir, y una barra fija abajo «Molido · 340 g · US$20 · Añadir» mientras el botón grande no esté a la vista. Hace exactamente lo mismo que el botón grande.
7. **Se recuerda lo elegido:** la molienda y el formato al salir y volver, y el formato (tostado o verde) al abrir otro café en la misma visita. Si no se puede (no alcanza el verde), vuelve al valor normal y lo dice.
8. **«Comparar» sale de la línea de arriba.** Entra a la barra que sigue (ícono) y sigue en el panel. Compara lo que está filtrado y muestra el sabor de cada café.
9. **Por llegar, a la vista.** La línea de conteo dice «9 cafés hoy · 1 por llegar · 1 agotado»; tocar «por llegar» los reúne, con su «Avísame».
10. **El envío, antes.** En la página del café: «Envío a EE. UU. desde US$18 · 6 a 10 días hábiles», calculado con los mismos datos de ejemplo que usa el pago (`destinations`; la cifra sale de ese cálculo), y marcado como ejemplo.
11. **Un aviso de ejemplo por pantalla,** claro, en vez de varios. En la lista nunca sale un marco de «Retrato por subir».
12. **«Nuevo» dice qué es:** «Café nuevo».
13. **Computadora:** las tarjetas miden lo mismo aunque la finca tenga un solo café. El botón ES/EN no flota sobre la barra de volver.

## 6. Las cinco versiones

Cada una es la D final con los arreglos comunes y **una** idea grande. Se nombran D1 a D5 (`v88` a `v92`). La página abre en la D1. Se pueden juntar; hay que decirlo en la guía.

### D1 · Con cara (`v88`)

**Idea:** cada finca se presenta con su gente. Responde al hallazgo 1 y al 4.

- En la lista, sobre la foto grande de la finca va **el retrato redondo** de quien la cultiva, montado en la esquina. Debajo: «La familia de Juanito» (pequeño), FINCA MIRAFLORES (grande), el lugar con «2 cafés hoy · desde US$20», y **una frase suya** entre comillas (`quote` en `js/data.js`).
- El selector se queda y ahora se entiende: al pasar a **Caficultores, la foto grande y la redonda se intercambian** (el retrato pasa a grande, la finca a redonda) y el nombre de la familia pasa a ser el título. Con animación; sin ella con «reducir movimiento».
- Con un filtro puesto, el encabezado corto de cada finca conserva retrato, nombre y frase.
- **Honestidad:** solo Miraflores tiene retrato. Donde no lo hay, el círculo lleva el dibujo del sombrero sobre crema, nunca un marco vacío ni una cara inventada. Las frases de las fincas de ejemplo llevan su marca de ejemplo, pequeña; la de Miraflores, «por confirmar».
- Se acepta si: en cada finca de la lista se ve quién cultiva sin abrir nada; el cambio de vista se entiende mirando una sola finca; nada se monta sobre el sombrero o la cara de las fotos (medirlo, como en `acabado.js`).

### D2 · Historias (`v89`)

**Idea:** las fotos redondas se abren como historias. Responde al 1 y a lo que un comprador esperó al tocarlas.

- Tocar una foto redonda abre, dentro de la página, **la historia de esa familia a pantalla completa**: foto de fondo, nombre, lugar y altura, su frase, y «Hoy tiene» con sus cafés (sabor y precio; tocar uno abre el café). Dos botones: «Ver sus cafés» (cierra y baja a esa finca) y «Conocer la finca».
- Se pasa a la siguiente tocando el borde derecho, deslizando o con las flechas; arriba, una raya por finca marca el avance. Un aro de color marca las que no se han visto (se recuerda en la visita).
- La primera vez, una línea bajo los círculos: «Toca una foto para conocerlos».
- Cierra con la X, con Escape o tocando fuera; el foco vuelve a la foto. La página de atrás no se mueve.
- El atajo no se pierde: foto redonda y luego un café son dos toques.
- Se acepta si: funciona con teclado y lector de pantalla; con 50 fincas la fila se desliza y las historias siguen el mismo orden; nada tapa el nombre ni los botones en 320 px.

### D3 · Tres vistas (`v90`)

**Idea:** el sabor deja de ser una sección y pasa a ser la tercera palabra: **Fincas · Caficultores · Sabores**. Responde al 2 y a lo que el dueño viene diciendo desde la D: integrar mejor esa sección.

- La sección «¿A qué quieres que sepa?» desaparece de Fincas y de Caficultores. Arriba quedan las tres palabras con su ícono, la fila de círculos y la línea de conteo con «Buscar y filtrar» a la derecha.
- En **Sabores**, los círculos son los cinco dibujos (con cuántos cafés tiene cada uno) y la lista se agrupa por sabor: «Chocolate y panela · 4 cafés». Cada tarjeta lleva la foto pequeña y el nombre de su finca. Un café va en el grupo de su nota principal; las otras se ven como dibujos.
- La barra que sigue lleva los tres íconos, y su lista desplegable salta entre sabores cuando se está en esa vista.
- Si las tres palabras no caben (320 a 390 px), las que no están elegidas quedan en ícono y la elegida muestra su palabra.
- En el panel, el sabor sigue como filtro.
- Se acepta si: el primer café queda al menos 100 px más arriba que en la D final en las dos primeras vistas; cambiar de vista conserva lo que se estaba leyendo cuando tiene sentido; ningún café se repite en dos grupos.

### D4 · Limpia (`v91`)

**Idea:** arriba, solo lo necesario. Responde al 2 y al 3 de la forma más directa.

- Primera línea: Fincas y Caficultores a la izquierda; a la derecha, una pastilla «Ir a una finca» (la misma lista desplegable de la barra).
- Segunda línea: los cinco sabores y, al final, el botón de filtros.
- **Sin fila de fotos redondas y sin línea de conteo arriba.** Las fotos grandes y la pastilla ya hacen ese trabajo. El conteo va en el botón del panel y al final de la lista; «por llegar» se alcanza desde el panel.
- Enseguida, la primera finca.
- Se acepta si: en el celular la primera finca empieza antes de 440 px y el primer café se asoma en la primera pantalla (844 px); en la computadora la primera finca empieza al menos 100 px más arriba que en la D final.

### D5 · Compra en dos toques (`v92`)

**Idea:** comprar sin dar la vuelta. Responde al 7 y al 8.

- Cada tarjeta lleva **«Añadir · US$20»**. Abre una hoja corta dentro de la página con formato, tamaño, molienda y cantidad, y el botón de añadir. **Es el mismo cuadro de compra de la página del café, montado ahí**: mismas reglas de saldo, cobro y aviso, mismos textos. No se escribe compra nueva (ver cómo lo hace `v/v51.js`, que llama a `DT.cart.add` con el mismo objeto).
- En la línea de conteo, un interruptor **Tostado | Verde**. En Verde, las tarjetas dicen «US$26 el kilo · quedan 96 kg», la hoja y la página del café abren en verde, y un café al que no le alcanza dice «Solo tostado». Se recuerda en la visita.
- Los cafés por llegar no llevan «Añadir»: llevan «Avísame», como hoy.
- Se acepta si: `compra.js` pasa completa (41 comprobaciones) también comprando desde la hoja; añadir desde la tarjeta son dos toques cuando sirve lo que viene marcado, y la molienda se ve antes de añadir; el foco vuelve a la tarjeta al cerrar.

## 7. Reglas de construcción y de entrega

- Trabajar en la copia de trabajo y copiar al repositorio, como en las rondas anteriores. Una versión por archivo (`v/v88.js` a `v/v92.js`), sobre `js/pulida.js`. `js/manifest.js`: D1 a D5 primero, luego la D final y las demás.
- **No se toca:** las reglas de compra ni los textos auditados del cuadro de compra y del carrito; la plantilla del sitio (cabecera, portada, banners, pie); las versiones anteriores, salvo el error de la molienda.
- Nunca nombres inventados para fotos de personas reales, ni suponer el género de quien sale en una foto. Lo de ejemplo se marca como ejemplo. Las acciones simuladas lo dicen («Prototipo: …»).
- Probar de 320 a 1.920 px, en español e inglés, con 5 y con 50 fincas, sin resultados, con teclado, con «reducir movimiento» y con la letra al 130 %.
- Pruebas: las de siempre (`humo`, `compra`, `teclado`, `navegacion`, `cabecera-y-menus`, `pulida`, `acabado`) sobre las cinco, y una nueva (`cinco.js`) con una comprobación por cada arreglo común y por cada criterio de aceptación de arriba. Batería completa al final; los 24 fallos conocidos de 4.11, 4.13, 4.14 y 4.15 son los únicos admitidos.
- Entrega: guía en español pensada para el celular, con **cuadros rojos** sobre lo que cambia en cada una frente a la D final y una tabla corta con las cinco medidas iguales; prototipo actualizado; `README.md`, descripción del PR y registro de auditoría. Sin enlaces privados en nada público.
- Decir con franqueza lo que no se hizo o no se pudo comprobar (iPhone real, personas reales, análisis automático de seguridad si sigue sin clave).
- Después de construir, si el dueño lo pide, repetir los seis recorridos simulados solo sobre la versión que escoja.

## 8. Lo que solo puede dar el dueño

1. **Retrato, nombres y una frase de cada familia.** Es lo que más pesó en los seis recorridos y no se arregla con diseño. La D1 y la D2 muestran cómo se vería; con solo Miraflores quedan a medias.
2. **El costo del envío,** aunque sea aproximado.
3. Si quien compra una bolsa debe ver los kilos de verde, o solo «Últimos kilos» cuando queden pocos.
4. Cuánto de cada bolsa le llega a la finca (lo pidió una compradora para confiar).

## 9. Fuera de este encargo

- Ordenar por precio (el tope de precio del panel sirvió bien).
- Explicar Honey, Lavado y Natural en palabras sencillas: falta un texto por proceso.
- Los números de los costales que se leen al revés en un banner: es la foto de la plantilla, no un volteo del prototipo.
