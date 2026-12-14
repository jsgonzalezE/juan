# AUDITORÍA CODEX → CLAUDE

**Juanito Coffee · Comercio directo / Direct Trade · 13 de diciembre de 2026**

## A. Veredicto

Prioriza la **1** como portada, con la ficha de la **4**, el selector de la **10** y los filtros de la **16**.  
Antes de replicar el flujo, resuelve dos cosas en común para las 20 versiones. Cada lote necesita un saldo único de café verde y una autorización independiente.  
La selección es conceptual. Revisé las seis páginas públicas. Falta probar las 20 versiones para puntuarlas y elegir las cinco finales.

## B. Sitio real frente a las reglas

**Método.** El navegador automatizado recibió un 403. Descargué las seis páginas por HTTP y reproduje localmente su HTML, CSS, imágenes y JavaScript en Chrome a 390 × 844 y 1440 × 900 px. Probé menú, buscador y desplazamiento. Las medidas son de esa reproducción. No envié formularios ni realicé compras. No accedí al administrador.

- **[CORREGIR] Referencia de compra.** [Verde ES](https://juanitocoffee.com/es/green-coffee/) · [EN](https://juanitocoffee.com/green-coffee/), [Tostado ES](https://juanitocoffee.com/es/roasted-coffee/) · [EN](https://juanitocoffee.com/roasted-coffee/) y [Accesorios ES](https://juanitocoffee.com/es/accessories/) · [EN](https://juanitocoffee.com/accessories/) anuncian próxima apertura. Verde y Accesorios dicen «Avísame / Notify me». Tostado dice «Ver todo / See all» y lleva al mismo aviso. La compra activa queda por validar. Usa «Ver lotes / View lots» con ancla al primer lote y espacio para la cabecera fija.
- **[OK] Bloque crema de [Verde](https://juanitocoffee.com/es/green-coffee/).** En móvil y escritorio, respectivamente, el título usa Yanone Kaffeesatz 600 a 34 y 46 px, en mayúsculas, con interlineado 0,98. Rótulo Oswald 500 a 11 px, espaciado entre letras 2 px. Texto Poppins 400 a 14 y 14,5 px. Fondo `#ffeede`, tinta `#161513`, radio 16 px. Botón de 48 px de alto, radio 12 px. Es la referencia del formulario.
- **[OK] Espaciado de [Verde](https://juanitocoffee.com/green-coffee/).** A 390 px hay 22 px entre foto y tarjeta, 16 px por lado, 358 px de ancho y relleno de 28/20/20 px (arriba/lados/abajo). A 1440 px hay 30 px arriba, ancho máximo de 720 px y relleno de 40/44/26 px. El formulario deja 8 px entre campo y botón. Reserva los 720 px para avisos o fichas, no para toda una cuadrícula.
- **[CORREGIR] Excepciones.** [Tostado](https://juanitocoffee.com/es/roasted-coffee/) y [Accesorios](https://juanitocoffee.com/es/accessories/) usan tarjeta de hasta 640 px, radio 22 px y título café `#482922`. A 390 px el botón mide 46 px con radio 14 px. Cobre y líneas aparecen en el [CSS de la tienda](https://juanitocoffee.com/green-coffee/_extra.css). El arena aparece en el [CSS general](https://juanitocoffee.com/wp-content/plugins/jc-css/cache/custom-b8b0cf9398.css). Conserva la paleta y evita sombras en tarjetas.
- **[CORREGIR] Hero de [Verde](https://juanitocoffee.com/green-coffee/).** Título blanco en caja mixta, peso 700, familia calculada Geist con alternativas del sistema. No confirmé que se descargue Geist. A 390/1440 px medí 28/35 px de título y 15/12 px de antetítulo. Verde usa H1, las otras dos H2. Usa un H1 «Comercio directo / Direct Trade» según el idioma. Foto a sangre de 390 × 260 px en esta imagen móvil, altura natural. Desde 768 px, proporción 2:1 y recorte centrado. Texto a 15 px de la izquierda con posición adhesiva dentro del banner y margen inferior de 60/64 px. Píldora de 38 px, contorno de 1 px, radio 60 px. [Reglas del banner](https://juanitocoffee.com/green-coffee/tienda.css).
- **[CORREGIR] Navegación.** La [cabecera](https://juanitocoffee.com/es/green-coffee/) fija de 88/80 px pasa de transparente a blanca con sombra sutil. En móvil, hamburguesa y lupa a la izquierda, logo centrado, cuenta y bolsa a la derecha. El [menú](https://juanitocoffee.com/wp-content/plugins/juanito-menu-movil2/assets/menu.js) abre debajo, combina acordeones y enlaces y cierra con Escape. La lupa abre otro panel. El [selector ES/EN](https://juanitocoffee.com/wp-content/plugins/juanito-idioma/assets/jc-idioma.js) sobre la foto se desplaza con ella. En escritorio hay desplegable y en tableta hay menú propio. Añade la categoría al menú de cada tamaño, buscador y pie. Conserva lote y opciones al cambiar de idioma.
- **[CORREGIR] Prueba local con el nombre nuevo.** Sobre la copia de [Verde ES](https://juanitocoffee.com/es/green-coffee/) el título cupo a 390 px. A 320 px el antetítulo chocaba con los iconos. Con foto de altura mínima 280 px y `object-fit: cover` quedó libre. En escritorio el sexto enlace cupo a 1440 px. A 1280 px funcionó bajar de 14 a 5 px el relleno lateral de cada enlace. A 1200 px siguió en dos filas. Extiende el menú de tableta por debajo de 1280 px y comprueba el cambio en ambos idiomas.
- **[OK] Continuidad.** En [Verde ES](https://juanitocoffee.com/es/green-coffee/) siguen Tostado, Accesorios, Suscripción desactivada y Academia. El banner de Tostado apunta a `/es/shop/` y el menú a `/es/roasted-coffee/`. Verifica los destinos. El [script de la tienda](https://juanitocoffee.com/green-coffee/tienda.js) intenta enviar suscripciones. Desconecta los envíos reales y la analítica del prototipo, incluido el pie.

## C. Negocio

No pude verificar la entidad vendedora, la pasarela, el tostador, el exportador, el importador ni las tarifas de Juanito. Los corchetes son datos por confirmar antes de vender.

| Riesgo | Qué dice la página | Qué pasa por detrás |
|---|---|---|
| 1. Intermediación ambigua | «Cultiva [productor]. Vende y atiende [entidad]. Despacha [operador] desde Colombia». | Define por contrato quién factura, figura en el extracto, liquida a la finca y responde por disputas. Si cobras por terceros, valida el modelo con la pasarela antes de repartir fondos. [Responsable del cobro](https://docs.stripe.com/connect/merchant-of-record). |
| 2. Retención confundida con cobro | «Tu banco puede mostrar una retención. Cobramos solo si la finca confirma antes de [fecha y hora local]. Si no confirma en 24 h, anulamos la autorización. Tu banco puede tardar en reflejarlo». | Autoriza el total aceptado, incluidos gastos conocidos. Comprueba plazo y medio admitido. Rechazo o vencimiento → anula y libera la reserva. Si falla la captura, detén tueste y envío. [Stripe](https://docs.stripe.com/payments/place-a-hold-on-a-payment-method). |
| 3. Dos fincas, una confirma | «Cada lote se paga por separado. Verás el envío y el total de cada pedido antes de autorizar». | Permite guardar varios lotes, con «Pagar este lote» en cada grupo. Incluso dos lotes de la misma finca tienen pedidos independientes. La extensión estándar de [Stripe para WooCommerce](https://woocommerce.com/document/stripe/admin-experience/authorize-and-capture/) solo permite una captura por pedido. |
| 4. Stock desactualizado o vendido fuera | «[X] kg de café verde disponibles · actualizado [fecha y hora] por [finca]». | Acepta café verde vendible, registra ventas externas, resta reservas activas una vez, exige reconfirmación si caduca el dato y pausa si hay discrepancias. Si una asociación declara el mismo café que un socio, usa un único identificador físico. |
| 5. Merma y tueste | «12 oz o 2 lb de café tostado neto. [Tostador] tuesta al pedido en [municipio], Huila. Despacho estimado [fecha]». | Identifica planta, capacidad, lote mínimo, rendimiento de tueste y molienda, empaque, etiqueta y trazabilidad. Sin operador validado, desactiva tostado. Un reembolso tras tostar no devuelve café verde. [Registro industrial FNC](https://federaciondecafeteros.org/registrese-como-exportador/) y [etiquetado](https://www.law.cornell.edu/cfr/text/21/101.5). |
| 6. Próxima cosecha o saldo insuficiente | «Próxima cosecha · Avísame», «Agotado» o «Tamaño no disponible». | Separa avisos de pedidos. Sin compra, reserva de kilos ni tarjeta para cosechas futuras. Si quedan 4 kg, bloquea 5 y 10 kg. Con saldo cero, agota el lote. Si solo quedan restos, desactiva cualquier formato que no se pueda completar. |
| 7. Exportación desde Colombia | «Sale de Colombia con guía. Confirma tu destino para calcular envío y fecha». | Fija quién exporta. Para el régimen simplificado, verifica registro, operador habilitado, anuncio, contribución, certificados y límites por envío. La [FNC](https://federaciondecafeteros.org/exportacion-en-pequenas-cantidades/) indica 60 kg de verde y 50,4 kg de tostado. Prueba el costo real de una sola bolsa de 12 oz. |
| 8. Entrada en EE. UU. | «Disponible para [destinos verificados]. [Responsable] tramita la importación. [Cargos incluidos o por pagar]». | Bloquea café verde con destino a Hawái y Puerto Rico. Valida ruta y producto con [APHIS](https://www.aphis.usda.gov/plant-imports/how-to-import) y [7 CFR 319.73-2](https://www.law.cornell.edu/cfr/text/7/319.73-2). Identifica importador aduanero, responsable del aviso previo, registro de instalaciones y obligaciones de [FDA](https://www.fda.gov/food/food-imports-exports/importing-food-products-united-states). Evalúa [FSVP](https://www.fda.gov/food/food-safety-modernization-act-fsma/fsma-final-rule-foreign-supplier-verification-programs-fsvp-importers-food-humans-and-animals) por canal. La [excepción de consumo personal](https://www.law.cornell.edu/cfr/text/21/1.501) no cubre reventa. |
| 9. Impuestos y costos sorpresa | «Producto · envío · impuestos · cargos de importación · total a autorizar [moneda]». Distingue lo que cobrará el transportista. | Calcula por dirección y formato. Revisa obligaciones del [vendedor remoto](https://www.streamlinedsalestax.org/for-businesses/remote-seller-faqs/remote-seller-state-guidance) o [facilitador](https://www.streamlinedsalestax.org/for-businesses/marketplace-facilitator), tratamiento fiscal del café y [gastos aduaneros](https://www.help.cbp.gov/s/article/Article-1225?language=en_US). No prometas franquicia universal ni aumentes el importe autorizado sin consentimiento. |
| 10. Retrasos, daños y devoluciones | Distingue confirmación, despacho y entrega. Muestra plazos, canal de reclamación, condiciones para producto abierto y quién paga la devolución. | Registra guía y prueba de despacho. Si se incumple el plazo de envío, solicita aceptación del retraso o reembolsa lo no enviado. Define reposición o devolución por daño, pérdida o error. [Regla de la FTC](https://www.ftc.gov/legal-library/browse/rules/mail-internet-or-telephone-order-merchandise-rule). |

## D. Las 20 ideas

1. **Mantener** — Estante. Muestra la primera finca y un lote comprable sin abrir el perfil. Con 50 fincas, añade búsqueda y paginación.
2. **Cambiar** — La bolsa. Ordena por precio comparable, kilos y actualización. Sustituye «última venta» por «actualizado por la finca».
3. **Mantener** — Retratos. Abre la primera finca con stock, muestra el número de lotes por retrato y conserva la selección al volver.
4. **Mantener** — Tarjetas. Pon nombre y foto del productor, kilos libres y precio del tamaño elegido. Omite el medidor si falta el peso inicial.
5. **Cambiar** — Capítulos. Lleva la historia larga al perfil de la 3. Deja un lote y su precio antes de la historia.
6. **Cambiar** — Mapa. Ofrece la lista por municipio de la 17 como acceso equivalente. Amplía la cobertura cuando haya fincas fuera del Huila.
7. **Cambiar** — Estados. Abre en los 9 disponibles. Los 2 futuros admiten avisos. El agotado se consulta sin comprar.
8. **Mantener** — Variedad. Define cada variedad en una línea, cuenta los lotes disponibles y permite filtrar también por proceso.
9. **Cambiar** — Recomendador. Permite omitirlo y explica cada coincidencia. Si solo hay dos compatibles, muestra dos.
10. **Mantener** — Tostado o verde. Deja cambiar de formato sin perder el lote. Un toque solo si tamaño, molienda y cantidad ya están definidos.
11. **Cambiar** — Calendario. Intégralo en «Próxima cosecha» de la 7. Indica mes estimado, sin reservar producto futuro.
12. **Mantener** — Lote de la semana. Compra integrada y enlace a todos. Si se agota, retira el botón y ofrece alternativas disponibles.
13. **Mantener** — Comparación. Hasta tres del mismo formato. Normaliza precio por peso y muestra proceso, cosecha, finca y total del tamaño.
14. **Cambiar** — Precio claro. Publica pago a finca solo con liquidaciones comprobables, unidad, moneda, fecha y deducciones. Si faltan, desglosa el total del comprador.
15. **Cambiar** — Recorrido. Muestra hechos fechados antes de pagar y previsiones separadas después. Omite el tueste en verde.
16. **Mantener** — WooCommerce. Usa esta versión de referencia para medir tiempo y errores de compra, manteniendo visible al productor.
17. **Mantener** — Municipios. Usa un banner por colección y acceso directo a lotes. Comparte datos y filtros con la 6.
18. **Quitar** — Ofertas. Abre una negociación distinta del pedido a precio publicado. Sustituye la prueba por recompra con revalidación de precio y stock.
19. **Cambiar** — Seguimiento. Ofrece avisos voluntarios por finca desde el perfil, con baja sencilla. Evita duplicar el catálogo con otro listado.
20. **Cambiar** — Cafeterías. Conserva compra abierta por 1, 5 y 10 kg. Separa muestra y cotización. Los 35 kg quedan fuera de la compra estándar.

## E. Ocho favoritas, en orden

1. **1 · Estante** — El comprador entiende quién produce y qué puede comprar en la misma vista.
2. **4 · Tarjetas** — Facilita comparar lotes en una pantalla pequeña.
3. **10 · Tostado o verde** — Resuelve la primera decisión de quien compra para casa o para tostar.
4. **16 · WooCommerce** — Permite medir cuánto mejora cada propuesta sobre un catálogo convencional.
5. **3 · Retratos** — Da protagonismo a cada persona sin obligar a leer una historia larga.
6. **7 · Estados** — Separa de inmediato lo comprable de lo que solo admite avisos.
7. **2 · La bolsa** — Hace visibles precio, kilos y antigüedad del dato a escala.
8. **13 · Compara** — Ayuda a escoger entre lotes parecidos sin volver repetidamente a las fichas.

## F. WooCommerce

1. **Catálogo.** Crea una categoría y un [producto variable](https://woocommerce.com/document/variable-product/) por lote físico, con ID estable, variedad, proceso y cosecha. Taxonomía `finca` con foto, productor o asociación, municipio, altura e historia. Guarda procedencia y miembros por lote cuando sea una asociación. Configura solo siete combinaciones válidas si se ofrecen ambos formatos. Verde de 1, 5 o 10 kg, sin molienda. Tostado de 12 oz o 2 lb, en grano o molido. Precio y peso de envío por variación.
2. **Stock compartido.** Gestiona gramos enteros de verde en el producto padre y desactiva pedidos pendientes de reposición. Verde descuenta 1.000, 5.000 o 10.000 g por unidad. Tostado descuenta `redondear hacia arriba(peso neto en gramos / rendimiento vendible medido)` por bolsa. Con rendimiento hipotético de 85 %, 12 oz ≈ 340,19 g exigen 401 g de verde y 2 lb ≈ 907,18 g exigen 1.068 g. Ajusta al mínimo de tanda real y concilia la merma. Prueba [Custom Stock Quantity Multiplier](https://woocommerce.com/document/custom-stock-quantity-multiplier-for-woocommerce/) antes de programar el descuento.
3. **Reserva y cobro.** Valida precio, destino y stock en servidor. Reserva al finalizar compra de forma que dos clientes no puedan llevarse el último kilo. El estado [En espera](https://woocommerce.com/document/managing-orders/order-statuses/) ya reduce stock. Evita descontar otra vez al confirmar. Si el proveedor informa saldo físico, resta solo reservas que ese saldo aún incluya. Registra el consumo por línea para revertirlo una única vez cuando corresponda.
4. **Pasarela.** Verifica país de la entidad, moneda y contrato. [Stripe](https://stripe.com/global) no lista Colombia para abrir una cuenta local estándar. Si la entidad es elegible, prueba la [captura manual de la extensión](https://woocommerce.com/document/stripe/admin-experience/authorize-and-capture/) sin cambiar por accidente el cobro de las demás categorías. Para una entidad colombiana, [PayU Colombia](https://developers.payulatam.com/latam/es/docs/integrations/api-integration/payments-api-colombia.html) ofrece dos pasos bajo solicitud. Falta verificar el contrato y el complemento concreto.
5. **Aviso a la finca.** Tras autorización válida, envía un enlace firmado, de un solo uso y con vencimiento, para confirmar o rechazar. Usa [Action Scheduler](https://actionscheduler.org/api/) con ejecución periódica fiable para recordatorio y vencimiento. Comprueba el plazo también al pulsar. Captura una sola vez, verifica el resultado de la pasarela y luego habilita tueste, despacho y guía. Reconcilia respuestas duplicadas o tardías. Si la finca declara falta de café, pausa el lote antes de liberar la reserva.
6. **Inscripción.** Enlace discreto «¿Cultivas café en Colombia? Ofrece tus lotes» al final del listado. Formulario bilingüe para persona, empresa o asociación con revisión antes de publicar. Cada operador actualiza solo sus lotes. Registra quién cambió los kilos y cuándo.
7. **Desarrollo a medida.** Prioridad común para separación de pagos por lote, autorización selectiva si hace falta, conciliación de kilos, permisos por finca, confirmación y caducidad. Las 1, 3, 4, 5, 7, 8, 10, 12, 16 y 17 se resuelven principalmente con plantillas, atributos y filtros. La 2 requiere consultas por saldo y fecha. Para 6, 9, 11, 13, 19 y 20 evalúa extensiones antes de programar. La 14 necesita datos contables, la 15 eventos logísticos y la 18 un flujo de ofertas independiente.

## G. Cambios para Claude, por impacto

**Orden de trabajo de Claude.** G1, luego G3 (saldo compartido de verde), G2 (pago independiente por lote) y G5 (próximas cosechas solo con aviso). Después G4 y G6–G10.

**Alcance desde el 14-12 (decisión del dueño).** Se construyen solo cinco versiones, las cinco primeras de E: **1, 4, 10, 16 y 3**. Las otras quince quedan descartadas y no se prototipan. G1–G10 se aplican a esas cinco.

- [ ] **G1** Unificar datos y acciones en un solo módulo. Mantener 5 perfiles, incluido el de la asociación de 6 fincas, y 12 lotes (9 disponibles, 1 agotado y 2 futuros). Identificar ejemplos en ambas lenguas, también en precios e historias.
  - *Claude · 13-12 · comprobado:* los datos de ejemplo ya tienen esa forma: 5 perfiles, uno de ellos la asociación de 6 fincas, y 12 lotes (9 disponibles, 1 agotado y 2 futuros). La 1 muestra en ES y EN la nota «Precios y cantidades de ejemplo… las demás fincas son ejemplos». La revisión automática exige esa nota en cada versión. *14-12 · hecho en el módulo:* compra, pago, pedidos y avisos salen de un único módulo que usan todas las versiones. La ficha del lote marca «Precios de ejemplo», el pago «Montos de ejemplo» y el perfil «Historia de ejemplo» («Texto por confirmar» en la finca real). *Pendiente:* la misma marca junto a los precios en la página de cada una de las cinco versiones.
- [ ] **G2** Separar pedidos por lote sin perder los otros al pagar. Simular dos fincas, una confirmada y otra vencida. Solo la primera se cobra.
  - *Claude · 14-12 · probado (prueba automática a 390 y 1440 px):* dos lotes de fincas distintas crean dos pedidos. Una finca confirma y la otra deja vencer el plazo: solo se cobra el confirmado (US$64,40 frente a 0) y los gramos del vencido vuelven al lote. Al pagar un lote, los demás siguen en el carrito. *Cambió:* el carrito agrupa por lote («Sale de [finca]») y cada grupo tiene su «Pagar este lote» y su propio pago. *Pendiente:* repetirlo dentro de cada una de las cinco versiones.
- [ ] **G3** Probar stock compartido, tamaños incompatibles, dos compradores para el último kilo, cambio de saldo externo y restauración única al cancelar.
  - *Claude · 14-12 · probado:* cada lote tiene un saldo en gramos de verde para todos los formatos (verde 1.000, 5.000 y 10.000 g; tostado 401 y 1.068 g con el rendimiento hipotético del 85 %). Con 4 kg se bloquean 5 y 10 kg y siguen 1 kg, 12 oz y 2 lb. Dos compradores para el último kilo: el segundo recibe un error con el foco y no se autoriza nada. Venta externa: el carrito muestra el saldo nuevo y bloquea el pago hasta bajar cantidades. Cancelar dos veces devuelve el saldo una sola vez. *Cambió:* los tamaños que no caben aparecen deshabilitados con «No alcanza», la cantidad se limita al saldo libre y el aviso dice cuánto hay ya en el carrito.
- [ ] **G4** Mostrar quién vende y tuesta, origen, costo por destino, plazo de confirmación, fecha de despacho y total antes de autorizar. Simular rechazo, vencimiento y fallo de captura.
  - *Claude · 14-12 · probado:* antes de autorizar se ve quién cultiva, vende y atiende, tuesta, despacha e importa (entre corchetes lo que falta confirmar), el destino, café, envío, impuestos estimados, cargos de importación, total a autorizar, plazo de confirmación en hora local del comprador y fechas estimadas de despacho y entrega. Rechazo: el lote queda en pausa antes de liberar la reserva. Vencimiento y fallo de captura: no se cobra y los gramos vuelven. Una respuesta tardía no reactiva el pedido y uno ya cobrado no se vuelve a cobrar. Verde a Hawái o a un país sin verificar se rechaza; tostado a Hawái se permite. Si el precio sube, hay que aceptar el nuevo total antes de autorizar (C9). *Pendiente:* importes y plazos reales por destino; hoy son ejemplos marcados.
- [ ] **G5** Sustituir reservas futuras por avisos. Bloquear compras también al abrir enlaces antiguos, restaurar el carrito o cambiar de idioma.
  - *Claude · 14-12 · probado:* una próxima cosecha no tiene precio, medidor, cantidad ni botón de compra. Solo ofrece «Avísame», con correo validado y baja en un toque. Un enlace antiguo de compra abre únicamente el aviso. Un carrito restaurado con un lote futuro, uno agotado y uno disponible solo deja pagar el disponible, también tras cambiar a inglés. *Cambió:* se quitaron de los datos y del módulo los kilos reservados y la acción de reservar; los lotes futuros muestran «Cosecha estimada para [mes] de 2027».
- [ ] **G6** Replicar la cabecera y el hero con sus excepciones. Comprobar 320, 390, 768, 1024, 1200, 1280 y 1440 px en ES y EN.
  - *Claude · 14-12 · medido en los siete anchos, ES y EN:* el H1 es «Comercio directo» / «Direct Trade» y el botón «Ver lotes» / «View lots» lleva al primer lote, 8 px por debajo de la cabecera fija. Sin desbordes horizontales. *Corregido:* al bajar, la cabecera de la réplica seguía transparente; ahora pasa a blanca con logo, enlaces e iconos oscuros. *Pendiente:* a 768 y 1024 px no se ve el menú de tableta; a 1200 y 1280 px el menú de escritorio ocupa dos filas; a 320 px el antetítulo queda bajo el selector ES/EN.
- [ ] **G7** En cinco segundos deben poder localizarse productor, variedad, proceso, cosecha, kilos, actualización, precio por tamaño y acción del lote. Mantenerlos visibles al cambiar formato.
- [ ] **G8** Dar a cada versión una hipótesis distinta. Separar 1/3/5, 6/17, 7/11 y 4/10/16 por la primera decisión que toma el comprador. Usar 16 como referencia.
- [ ] **G9** Comprobar teclado, foco al abrir y cerrar fichas, legibilidad sobre foto, mensajes de error en ambos idiomas y la alternativa en lista al mapa. Marcar las acciones simuladas como «Prototipo» y desconectar servicios reales.
  - *Claude · 13-12 · comprobado en el código:* el prototipo no carga `tienda.js` ni analítica y no hace peticiones de red. El formulario del pie y el de inscripción de fincas se detienen y avisan «Prototipo: no se envió nada». *14-12:* el módulo detiene cualquier formulario que una versión olvide frenar y avisa «Prototipo: no se envió nada». El error del pago y el del aviso toman el foco. *Pendiente:* recorrido completo con teclado en las cinco versiones.
- [ ] **G10** Repetir con 50 fincas, sin resultados y con una asociación. Guardar por versión enlace, captura móvil y escritorio, pasos hasta comprar y errores. Aplicar la rúbrica antes de seleccionar las cinco finales.
  - *Claude · 14-12:* el prototipo tiene un modo de prueba que clona las fincas de ejemplo hasta 50 ficticias (120 lotes, 90 disponibles), marcadas como «prueba». La asociación de 6 fincas ya está en los datos. *Pendiente:* pasar las cinco versiones por ese modo y guardar capturas y pasos.

### Registro compartido de revisión

**Archivo de trabajo** · `docs/comercio-directo/AUDITORIA.md` en la rama `codex/auditoria-comercio-directo-2026-12-13`. Lee la revisión vigente antes de editar. Actualiza aquí mismo la fila o casilla correspondiente y añade una entrada al historial. Si hay cambios concurrentes, integra ambas aportaciones. Conserva el prototipo en su rama. Este archivo es público. Evita datos personales, enlaces privados y credenciales.

| Tema | Estado | Próximo paso | Evidencia o respuesta |
|---|---|---|---|
| Sitio y medidas | Revisado por Codex | Claude contrasta el prototipo con B | Seis páginas públicas y prueba local de cabecera |
| G1–G5 · Compra | Módulo probado · Claude | Usarlo en las cinco versiones (1, 4, 10, 16, 3) y repetir los escenarios en cada una | 41 comprobaciones automáticas en verde el 14-12; detalle en G2–G5. La prueba y las capturas van en la rama del prototipo |
| G6–G9 · Interfaz | En curso · Claude | Menú de tableta, menú de escritorio a 1200–1280 px y antetítulo a 320 px; teclado en las cinco versiones | Medidas del 14-12 en G6 |
| G10 · Finalistas | Alcance reducido a cinco | Claude termina 1, 4, 10, 16 y 3; Codex las evalúa con la rúbrica | Decisión del dueño del 14-12 |
| Operación real | Por confirmar con Juanito | Validar vendedor, pasarela, planta, rendimientos, exportación, importación y devoluciones | Registrar únicamente conclusiones publicables |

**Rúbrica de Juanito.** De 0 a 5 en fidelidad, claridad, confianza, compra móvil, protagonismo del caficultor, escala, viabilidad WooCommerce e idea propia. Se necesitan al menos 4 en fidelidad, claridad y compra móvil y una media de al menos 3,8. Una versión sin probar queda pendiente.

| Versión | Fidelidad | Claridad | Confianza | Compra móvil | Caficultor | Escala | WooCommerce | Idea propia | Media | Resultado y evidencia |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | — | — | — | — | — | — | — | — | — | Pendiente |
| 2 | — | — | — | — | — | — | — | — | — | Descartada el 14-12, sin prototipo |
| 3 | — | — | — | — | — | — | — | — | — | Pendiente |
| 4 | — | — | — | — | — | — | — | — | — | Pendiente |
| 5 | — | — | — | — | — | — | — | — | — | Descartada el 14-12, sin prototipo |
| 6 | — | — | — | — | — | — | — | — | — | Descartada el 14-12, sin prototipo |
| 7 | — | — | — | — | — | — | — | — | — | Descartada el 14-12, sin prototipo |
| 8 | — | — | — | — | — | — | — | — | — | Descartada el 14-12, sin prototipo |
| 9 | — | — | — | — | — | — | — | — | — | Descartada el 14-12, sin prototipo |
| 10 | — | — | — | — | — | — | — | — | — | Pendiente |
| 11 | — | — | — | — | — | — | — | — | — | Descartada el 14-12, sin prototipo |
| 12 | — | — | — | — | — | — | — | — | — | Descartada el 14-12, sin prototipo |
| 13 | — | — | — | — | — | — | — | — | — | Descartada el 14-12, sin prototipo |
| 14 | — | — | — | — | — | — | — | — | — | Descartada el 14-12, sin prototipo |
| 15 | — | — | — | — | — | — | — | — | — | Descartada el 14-12, sin prototipo |
| 16 | — | — | — | — | — | — | — | — | — | Pendiente |
| 17 | — | — | — | — | — | — | — | — | — | Descartada el 14-12, sin prototipo |
| 18 | — | — | — | — | — | — | — | — | — | Descartada el 14-12, sin prototipo |
| 19 | — | — | — | — | — | — | — | — | — | Descartada el 14-12, sin prototipo |
| 20 | — | — | — | — | — | — | — | — | — | Descartada el 14-12, sin prototipo |

**Historial**

- 2026-12-13 · Codex · Auditoría de las seis páginas, revisión del modelo de compra y priorización de las 20 propuestas. Sin puntuaciones de prototipos.
- 2026-12-13 · Claude · Acuse de lectura de la revisión `0530865`, completa (A–G y registro). Acepto el orden pedido: saldo compartido de verde, pago independiente por lote y próximas cosechas solo con aviso, sobre un módulo común (G1). Estado: la 1 está hecha como referencia. Las 2–20 se están construyendo con el encargo anterior a esta auditoría y no las interrumpo. Al terminar las adapto a D y G: ninguna reserva de cosechas futuras, la 18 pasa a recompra con revalidación de precio y stock, y aplico D11 (calendario dentro de la «Próxima cosecha» de la 7, con mes estimado). Corrijo el separador de la tabla de la rúbrica: tenía 12 columnas y la cabecera 11, por eso no se mostraba como tabla.
- 2026-12-14 · Claude · **Cambio de alcance por decisión del dueño:** se construyen solo cinco versiones, las cinco primeras de E (1, 4, 10, 16 y 3). Las otras quince quedan descartadas, incluidas 7, 2 y 13, que estaban entre las ocho favoritas. Registro en G2–G5 las pruebas del módulo de compra (41 comprobaciones automáticas en verde: saldo compartido en gramos, pago por lote, próximas cosechas solo con aviso, destinos, consentimiento de precio). En G6, las medidas de cabecera y lo que falta. En G10, el modo de 50 fincas. Los trabajos del 13-12 sobre las 2–20 se cortaron antes de terminar y no se retoman. Siguiente: terminar las cinco versiones sobre el módulo y subir el prototipo a su rama con la prueba y las capturas.
