#!/usr/bin/env bash
# Corre todas las pruebas, una tras otra, contra el servidor local del prototipo.
# uso: bash todas.sh          (resumen en salida/resumen.txt, registros en salida/registros/)
#      DT_BASE=http://127.0.0.1:9000 bash todas.sh   si el servidor está en otra dirección
cd "$(dirname "$0")"
BASE="${DT_BASE:-http://127.0.0.1:8765}"
# las formas salen de js/manifest.js (o de DT_FORMS=v34,v41)
FORMAS="$(echo "${DT_FORMS:-$(grep -o '"id": *"v[0-9]*"' ../js/manifest.js | grep -o 'v[0-9]*' | tr '\n' ',')}" | tr ',' ' ')"
mkdir -p salida/registros; : > salida/resumen.txt
corre() {
  nombre="$1"; shift
  "$@" > "salida/registros/$nombre.txt" 2>&1; codigo=$?
  printf '%-18s salida=%s  %s\n' "$nombre" "$codigo" "$(grep -v '^\s*$' "salida/registros/$nombre.txt" | tail -1 | cut -c1-150)" | tee -a salida/resumen.txt
}
corre humo node humo.js 320,390,768,1024,1440,1920 es,en
for v in $FORMAS; do corre "compra-$v" node compra.js "$BASE" "$v"; done
# celular de las formas con herramientas en paneles (4.11-4.15)
for v in $FORMAS; do case "$v" in v6[1-5]) corre "movil-$v" node movil.js "$v" 360,390;; esac; done
# las opciones con fincas en grande (4.16-4.20)
for v in $FORMAS; do case "$v" in v6[6-9]|v70) corre "grande-$v" node grande.js "$v";; esac; done
# la 04 afinada
case " $FORMAS " in *" v71 "*) corre afinada-chica node afinada.js 320,360,390; corre afinada-grande node afinada.js 768,1024,1440;; esac
# las propuestas livianas A, B y C
for v in $FORMAS; do case "$v" in v7[2-4]) corre "ligera-$v" node ligera.js 320,360,390,768,1024,1440 "$v";; esac; done
# la D, ordenada con lo que mostraron los compradores simulados
case " $FORMAS " in *" v75 "*) corre ordenada-chica node ordenada.js 320,360,390; corre ordenada-grande node ordenada.js 768,1024,1440;; esac
# la E, la D pulida en tres rondas con compradores simulados
case " $FORMAS " in *" v76 "*) corre pulida-chica node pulida.js 320,360,390; corre pulida-grande node pulida.js 768,1024,1440;; esac
# las diez versiones sobre la E (E1 a E10)
case " $FORMAS " in *" v77 "*|*" v8"[0-7]*) corre variantes-chica node variantes.js 320,390,768; corre variantes-grande node variantes.js 360,1024,1280,1440; corre acabado node acabado.js; corre hallazgos node hallazgos.js;; esac
# la D final (v87): las pruebas de su base con sus propias palabras y las suyas
case " $FORMAS " in *" v87 "*) corre final-chica node final.js 320,360,390; corre final-grande node final.js 820,1024,1280,1440; corre pulida-v87-chica node pulida.js 320,360,390 v87; corre pulida-v87-grande node pulida.js 768,1024,1440 v87;; esac
# las cinco versiones sobre la D final (D1 a D5): los trece arreglos y lo propio de cada una (cinco/<versión>.js)
for v in $FORMAS; do case "$v" in v8[89]|v9[0-2]) corre "cinco-$v-chica" node cinco.js 320,390,768 "$v"; corre "cinco-$v-grande" node cinco.js 1024,1280,1920 "$v";; esac; done
case " $FORMAS " in *" v88 "*) corre revision node revision.js 390,1280;; esac
for v in $FORMAS; do case "$v" in v8[89]|v92) corre "pulida-$v" node pulida.js 390,1280 "$v";; esac; done
corre teclado node teclado.js
corre navegacion node navegacion.js 390,1280,1440 5,50
corre cabecera-y-menus node cabecera-y-menus.js
echo FIN | tee -a salida/resumen.txt
