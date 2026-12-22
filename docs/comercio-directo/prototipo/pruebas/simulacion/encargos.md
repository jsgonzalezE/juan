# Encargos de los compradores simulados

Cada comprador es un agente de inteligencia artificial que recibe un personaje y una tarea, lee `brief.md` y solo ve capturas de la pantalla del celular. No son personas: sirven para encontrar tropiezos, no reemplazan una prueba con clientes.

## Las seis personas y su tarea principal

| | Quién es | Tarea |
|---|---|---|
| 1 | **Laura**, 34. Compra café de especialidad por internet de vez en cuando. Le gustan los cafés afrutados o cítricos. No gasta más de 22 dólares por bolsa. | Encontrar un café que le guste (afrutado o cítrico, máximo 22 dólares la bolsa de café tostado), dejarlo en el carrito y ver el carrito. |
| 2 | **Andrés**, 41. Toma café todos los días, pero no sabe de variedades ni procesos. Un amigo le recomendó el café del «Grupo Los Naranjos». | Encontrar esa finca, ver qué cafés tiene hoy, dejar en el carrito el más barato y ver el carrito. |
| 3 | **Marta**, 52. Le importa a quién le compra: quiere ver a las personas y leer su historia. No es rápida con el celular. | Averiguar quién está detrás de Finca Miraflores, decidir si les compraría y, si sí, dejar un café suyo en el carrito. |
| 4 | **Diego**, 29, ingeniero. Compara antes de comprar. | Saber qué finca tiene el café más barato y cuál tiene más kilos, ver dos cafés lado a lado, decidir y dejar uno en el carrito. |
| 5 | **Sofía**, 26. Llegó por un enlace de Instagram; no conoce la marca ni busca nada. Se va rápido de las páginas que no entiende. | Mirar la página como lo haría normalmente (10 a 20 pasos) y decidir si compraría algo o se iría. |
| 6 | **Camilo**, 38. Tiene una tostadora pequeña y compra café verde directo a fincas. | Dejar en el carrito 10 kilos de café verde de un lote y averiguar cuándo hay una próxima cosecha. |

Ninguno conoce la tienda. A todos menos a Marta y a Sofía se les pide además, antes de terminar, encontrar cómo ver a los caficultores en lugar de las fincas.

## Primera ronda (A, B y C)

Cada persona hizo su tarea principal en una versión (Laura y Camilo en la A, Andrés y Diego en la B, Marta y Sofía en la C) y dos tareas cortas en las otras dos: pasar a ver a los caficultores y encontrar dónde se escoge por sabor (o dónde se compara, o dónde se filtra por proceso).

## Segunda ronda (D)

Otros seis agentes con las mismas personas y la misma tarea principal, palabra por palabra, ahora en la D (`v75`). Después, las dos tareas cortas en la A (`v72`, máximo 8 pasos), para preguntar cuál de las dos es más clara. Vieron primero la D, y eso puede inclinar la comparación.

Andrés, Diego y Camilo hicieron además una tercera sesión en la D (máximo 8 pasos): bajar hasta la tercera finca y, desde ahí, sin volver arriba deslizando, saltar a la última finca y pasar a ver a los caficultores.

## Cómo repetirlo

```bash
python3 -m http.server 8765          # en la carpeta del prototipo
cd pruebas/simulacion
node sim-server.js                    # el «teléfono»: 390 × 844, deja las sesiones en runs/
node sim.js new prueba v75            # abre una sesión; el resto de órdenes está en brief.md
node resumen.js r2- --full            # el recorrido de cada sesión: qué tocó y qué pensó
python3 cuadros.py r2-p4-d 0 6 fotos  # una foto por pantalla, con un círculo rojo donde tocó
```

El servidor bloquea todo lo que no sea el prototipo local (y las fuentes), así que los enlaces al sitio real no se abren.
