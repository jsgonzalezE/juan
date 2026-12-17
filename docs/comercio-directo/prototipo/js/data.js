/* Direct Trade · shared sample data (bilingual). Read through DT.* helpers. */
window.DT_DATA = {
  sampleNote: {
    en: 'Sample prices and quantities. Finca Miraflores is the Juanito family farm; the other farms are examples.',
    es: 'Precios y cantidades de ejemplo. Finca Miraflores es la finca de la familia de Juanito; las demás fincas son ejemplos.'
  },
  updated: { en: 'Updated today, 8:40 a.m. (Colombia)', es: 'Actualizado hoy, 8:40 a. m. (Colombia)' },

  towns: {
    gigante:  { name: 'Gigante',  dept: 'Huila', map: { x: 48.2, y: 61.8 }, img: 'mountains',
      blurb: { en: 'Steep slopes above the Magdalena valley, cool nights, sweet coffees.', es: 'Laderas empinadas sobre el valle del Magdalena, noches frías, cafés dulces.' } },
    acevedo:  { name: 'Acevedo',  dept: 'Huila', map: { x: 34.3, y: 86.2 }, img: 'valley',
      blurb: { en: 'One of the highest-producing towns in Colombia, on the edge of the Cueva de los Guácharos park.', es: 'Uno de los municipios más cafeteros de Colombia, al borde del parque Cueva de los Guácharos.' } },
    pitalito: { name: 'Pitalito', dept: 'Huila', map: { x: 27.0, y: 83.6 }, img: 'green-mist',
      blurb: { en: 'The southern hub of Huila coffee, with many small family farms and associations.', es: 'El centro cafetero del sur del Huila, con muchas fincas familiares y asociaciones.' } }
  },

  growers: [
    {
      id: 'miraflores', kind: 'family', real: true,
      name: 'Finca Miraflores',
      who: { en: 'The Juanito family', es: 'La familia de Juanito' },
      /* person = who the Growers view names; portrait = their photo (none yet for the example farms: a placeholder is drawn) */
      person: { en: 'The Juanito family', es: 'La familia de Juanito' }, portrait: 'family-miraflores',
      town: 'gigante', altitude: '1,650–1,800 m', hectares: 6,
      photo: 'family-miraflores', photoAlt: { en: 'The couple who run Finca Miraflores, in front of their farm', es: 'La pareja que trabaja Finca Miraflores, frente a su finca' },
      cover: 'grower-dusk', coverAlt: { en: 'Coffee field at Finca Miraflores at dusk', es: 'Cafetal de Finca Miraflores al atardecer' },
      story: {
        en: 'The family farm behind Juanito Coffee. They pick by hand, ferment in small tanks and dry on raised beds above the house.',
        es: 'La finca familiar detrás de Juanito Coffee. Recogen a mano, fermentan en tanques pequeños y secan en camas altas junto a la casa.'
      },
      quote: { en: 'We only offer what is already dry and bagged at home.', es: 'Solo ofrecemos lo que ya está seco y empacado en la casa.' },
      since: 2026, responds: { en: 'Usually confirms in 6 h', es: 'Suele confirmar en 6 h' }, sales: 41
    },
    {
      id: 'villa-betulia', kind: 'family',
      name: 'Finca Villa Betulia',
      who: { en: 'A family farm in Acevedo', es: 'Finca familiar en Acevedo' },
      person: { en: 'Villa Betulia family', es: 'Familia de Villa Betulia' }, portrait: '',
      town: 'acevedo', altitude: '1,700 m', hectares: 4,
      photo: 'green-mist', photoAlt: { en: 'Coffee hills in Acevedo, Huila', es: 'Montañas cafeteras de Acevedo, Huila' },
      cover: 'green-mist', coverAlt: { en: 'Coffee hills in Acevedo, Huila', es: 'Montañas cafeteras de Acevedo, Huila' },
      story: {
        en: 'Caturra under shade trees, washed and dried slowly. A classic Huila cup: chocolate, citrus and a lot of sweetness.',
        es: 'Caturra bajo sombra, lavado y secado despacio. Una taza clásica del Huila: chocolate, cítricos y mucho dulzor.'
      },
      quote: { en: 'Slow drying is where the sweetness comes from.', es: 'El dulzor sale del secado lento.' },
      since: 2026, responds: { en: 'Usually confirms in 12 h', es: 'Suele confirmar en 12 h' }, sales: 23
    },
    {
      id: 'el-mirador', kind: 'family',
      name: 'Finca El Mirador',
      who: { en: 'A family farm in Acevedo', es: 'Finca familiar en Acevedo' },
      person: { en: 'El Mirador family', es: 'Familia de El Mirador' }, portrait: '',
      town: 'acevedo', altitude: '1,820 m', hectares: 3,
      photo: 'huila-dusk', photoAlt: { en: 'Sunset over the coffee mountains of Huila', es: 'Atardecer sobre las montañas cafeteras del Huila' },
      cover: 'huila-dusk', coverAlt: { en: 'Sunset over the coffee mountains of Huila', es: 'Atardecer sobre las montañas cafeteras del Huila' },
      story: {
        en: 'Pink Bourbon high up, close to the ridge. Floral and juicy when washed, jammy when dried in the cherry.',
        es: 'Pink Bourbon en lo alto, cerca del filo. Floral y jugoso cuando es lavado; a mermelada cuando se seca en cereza.'
      },
      quote: { en: 'Pink Bourbon asks for patience, and it pays back.', es: 'El Pink Bourbon pide paciencia, y la devuelve.' },
      since: 2026, responds: { en: 'Usually confirms in 18 h', es: 'Suele confirmar en 18 h' }, sales: 17
    },
    {
      id: 'la-esperanza', kind: 'family',
      name: 'Finca La Esperanza',
      who: { en: 'A family farm in Gigante', es: 'Finca familiar en Gigante' },
      person: { en: 'La Esperanza family', es: 'Familia de La Esperanza' }, portrait: '',
      town: 'gigante', altitude: '1,700 m', hectares: 5,
      photo: 'valley', photoAlt: { en: 'Valley with coffee farms in Huila', es: 'Valle con fincas cafeteras en el Huila' },
      cover: 'valley', coverAlt: { en: 'Valley with coffee farms in Huila', es: 'Valle con fincas cafeteras en el Huila' },
      story: {
        en: 'Old red Bourbon trees the family kept when everyone else switched. Round, sweet and easy to love.',
        es: 'Matas viejas de Bourbon rojo que la familia conservó cuando todos cambiaron. Redondo, dulce y fácil de querer.'
      },
      quote: { en: 'My father planted these trees; we never cut them.', es: 'Estas matas las sembró mi papá; nunca las cortamos.' },
      since: 2026, responds: { en: 'Usually confirms in 12 h', es: 'Suele confirmar en 12 h' }, sales: 12
    },
    {
      id: 'los-naranjos', kind: 'group',
      name: 'Grupo Asociativo Los Naranjos',
      who: { en: 'An association of 6 farms in Pitalito', es: 'Asociación de 6 fincas en Pitalito' },
      person: { en: 'Los Naranjos associates', es: 'Asociados de Los Naranjos' }, portrait: 'sorting-hands',
      town: 'pitalito', altitude: '1,600–1,950 m', hectares: 31, farms: 6,
      photo: 'sorting-hands', photoAlt: { en: 'Hands sorting coffee cherries at the wet mill', es: 'Manos seleccionando cereza de café en el beneficiadero' },
      cover: 'mountains', coverAlt: { en: 'Coffee mountains in the south of Huila', es: 'Montañas cafeteras del sur del Huila' },
      story: {
        en: 'Six neighbouring farms that process together. Larger lots for cafés, plus a small Gesha they save for special releases.',
        es: 'Seis fincas vecinas que benefician juntas. Lotes grandes para cafeterías y un Gesha pequeño que guardan para ediciones especiales.'
      },
      quote: { en: 'Together we can ship a full box, every month.', es: 'Juntos podemos despachar una caja completa cada mes.' },
      since: 2026, responds: { en: 'Usually confirms in 4 h', es: 'Suele confirmar en 4 h' }, sales: 58
    }
  ],

  /* status: open | sold | next. kgTotal = what the farm declared for this lot; kgLeft = still at the farm today. */
  lots: [
    {
      id: 'mir-castillo-honey', grower: 'miraflores', name: 'Gigante Honey',
      variety: 'Castillo', process: { en: 'Honey', es: 'Honey' },
      harvest: { en: 'Main crop 2026', es: 'Cosecha principal 2026' }, harvested: '2026-06',
      score: 85, altitude: 1750,
      notes: { en: ['Panela', 'Red apple', 'Cacao nibs'], es: ['Panela', 'Manzana roja', 'Nibs de cacao'] },
      kgTotal: 300, kgLeft: 96, status: 'open', updated: '2026-12-13T08:40', lastSale: { en: '2 h ago', es: 'hace 2 h' },
      roasted: { s12: 20, s2lb: 48 }, green: { perKg: 26 }
    },
    {
      id: 'mir-caturra-natural', grower: 'miraflores', name: 'Miraflores Natural',
      variety: 'Caturra', process: { en: 'Natural', es: 'Natural' },
      harvest: { en: 'Main crop 2026', es: 'Cosecha principal 2026' }, harvested: '2026-07',
      score: 86, altitude: 1780,
      notes: { en: ['Strawberry jam', 'Dark chocolate', 'Red wine'], es: ['Mermelada de fresa', 'Chocolate oscuro', 'Vino tinto'] },
      kgTotal: 120, kgLeft: 34, status: 'open', updated: '2026-12-12T17:10', lastSale: { en: 'yesterday', es: 'ayer' },
      roasted: { s12: 24, s2lb: 58 }, green: { perKg: 32 }
    },
    {
      id: 'vb-caturra-washed', grower: 'villa-betulia', name: 'Villa Betulia',
      variety: 'Caturra', process: { en: 'Washed', es: 'Lavado' },
      harvest: { en: 'Main crop 2026', es: 'Cosecha principal 2026' }, harvested: '2026-06',
      score: 84.5, altitude: 1700,
      notes: { en: ['Chocolate', 'Citrus', 'Sweet'], es: ['Chocolate', 'Cítricos', 'Dulce'] },
      kgTotal: 600, kgLeft: 410, status: 'open', updated: '2026-12-13T07:15', lastSale: { en: '35 min ago', es: 'hace 35 min' },
      roasted: { s12: 18, s2lb: 42 }, green: { perKg: 22 }
    },
    {
      id: 'elm-pink-washed', grower: 'el-mirador', name: 'El Mirador',
      variety: 'Pink Bourbon', process: { en: 'Washed', es: 'Lavado' },
      harvest: { en: 'Main crop 2026', es: 'Cosecha principal 2026' }, harvested: '2026-07',
      score: 86.5, altitude: 1820,
      notes: { en: ['Rose', 'Peach', 'Panela'], es: ['Rosa', 'Durazno', 'Panela'] },
      kgTotal: 240, kgLeft: 58, status: 'open', updated: '2026-12-13T06:50', lastSale: { en: '1 h ago', es: 'hace 1 h' },
      roasted: { s12: 22, s2lb: 52 }, green: { perKg: 30 }
    },
    {
      id: 'elm-pink-natural', grower: 'el-mirador', name: 'El Mirador Natural',
      variety: 'Pink Bourbon', process: { en: 'Natural', es: 'Natural' },
      harvest: { en: 'Main crop 2026', es: 'Cosecha principal 2026' }, harvested: '2026-07',
      score: 87.5, altitude: 1840,
      notes: { en: ['Blackberry', 'Hibiscus', 'Cocoa'], es: ['Mora', 'Flor de Jamaica', 'Cacao'] },
      kgTotal: 90, kgLeft: 0, status: 'sold', updated: '2026-12-02T15:30', soldOn: { en: 'Sold out on Dec 2', es: 'Agotado el 2 de diciembre' },
      roasted: { s12: 28, s2lb: 66 }, green: { perKg: 38 }
    },
    {
      id: 'esp-bourbon-washed', grower: 'la-esperanza', name: 'La Esperanza',
      variety: 'Bourbon', process: { en: 'Washed', es: 'Lavado' },
      harvest: { en: 'Main crop 2026', es: 'Cosecha principal 2026' }, harvested: '2026-06',
      score: 85, altitude: 1700,
      notes: { en: ['Brown sugar', 'Plum', 'Milk chocolate'], es: ['Azúcar morena', 'Ciruela', 'Chocolate con leche'] },
      kgTotal: 350, kgLeft: 212, status: 'open', updated: '2026-12-12T18:05', lastSale: { en: '5 h ago', es: 'hace 5 h' },
      roasted: { s12: 19, s2lb: 45 }, green: { perKg: 24 }
    },
    {
      id: 'esp-caturra-mitaca', grower: 'la-esperanza', name: 'La Esperanza Mitaca',
      variety: 'Caturra', process: { en: 'Washed', es: 'Lavado' },
      harvest: { en: 'Fly crop 2026', es: 'Mitaca 2026' }, harvested: '2026-11',
      score: 84, altitude: 1680,
      notes: { en: ['Caramel', 'Orange', 'Almond'], es: ['Caramelo', 'Naranja', 'Almendra'] },
      kgTotal: 140, kgLeft: 140, status: 'open', updated: '2026-12-09T09:20', isNew: true, lastSale: { en: 'new this week', es: 'nuevo esta semana' },
      roasted: { s12: 18, s2lb: 42 }, green: { perKg: 21 }
    },
    {
      id: 'nar-gesha-natural', grower: 'los-naranjos', name: 'Edición Especial',
      variety: 'Gesha', process: { en: 'Natural', es: 'Natural' },
      harvest: { en: 'Main crop 2026', es: 'Cosecha principal 2026' }, harvested: '2026-07',
      score: 88.5, altitude: 1950,
      notes: { en: ['Jasmine', 'Bergamot', 'Mango'], es: ['Jazmín', 'Bergamota', 'Mango'] },
      kgTotal: 60, kgLeft: 18, status: 'open', updated: '2026-12-13T09:05', lastSale: { en: '20 min ago', es: 'hace 20 min' },
      roasted: { s12: 32, s2lb: 78 }, green: { perKg: 58 }
    },
    {
      id: 'nar-tabi-washed', grower: 'los-naranjos', name: 'Los Naranjos Tabi',
      variety: 'Tabi', process: { en: 'Washed', es: 'Lavado' },
      harvest: { en: 'Main crop 2026', es: 'Cosecha principal 2026' }, harvested: '2026-06',
      score: 85.5, altitude: 1780,
      notes: { en: ['Honey', 'Tangerine', 'Almond'], es: ['Miel', 'Mandarina', 'Almendra'] },
      kgTotal: 900, kgLeft: 640, status: 'open', updated: '2026-12-12T16:40', lastSale: { en: '3 h ago', es: 'hace 3 h' },
      roasted: { s12: 19, s2lb: 45 }, green: { perKg: 23 }
    },
    {
      id: 'nar-castillo-washed', grower: 'los-naranjos', name: 'Los Naranjos Café de la Casa',
      variety: 'Castillo', process: { en: 'Washed', es: 'Lavado' },
      harvest: { en: 'Main crop 2026', es: 'Cosecha principal 2026' }, harvested: '2026-05',
      score: 84, altitude: 1650,
      notes: { en: ['Caramel', 'Red apple', 'Cocoa'], es: ['Caramelo', 'Manzana roja', 'Cacao'] },
      kgTotal: 1800, kgLeft: 1240, status: 'open', updated: '2026-12-13T08:10', lastSale: { en: '50 min ago', es: 'hace 50 min' }, wholesale: true,
      roasted: { s12: 18, s2lb: 40 }, green: { perKg: 19 }
    },
    {
      id: 'mir-tabi-next', grower: 'miraflores', name: 'Miraflores Tabi',
      variety: 'Tabi', process: { en: 'Washed', es: 'Lavado' },
      harvest: { en: 'Main crop 2027', es: 'Cosecha principal 2027' }, opens: { en: 'Harvest expected in May 2027', es: 'Cosecha estimada para mayo de 2027' }, expected: '2027-05',
      score: null, altitude: 1760,
      notes: { en: ['Expected: panela', 'Lime', 'Cocoa'], es: ['Esperado: panela', 'Limón', 'Cacao'] },
      kgTotal: 200, kgEst: 200, kgLeft: 0, status: 'next',
      roasted: { s12: 20, s2lb: 48 }, green: { perKg: 25 }
    },
    {
      id: 'vb-honey-next', grower: 'villa-betulia', name: 'Villa Betulia Honey',
      variety: 'Caturra', process: { en: 'Honey', es: 'Honey' },
      harvest: { en: 'Main crop 2027', es: 'Cosecha principal 2027' }, opens: { en: 'Harvest expected in June 2027', es: 'Cosecha estimada para junio de 2027' }, expected: '2027-06',
      score: null, altitude: 1700,
      notes: { en: ['Expected: caramel', 'Peach', 'Cocoa'], es: ['Esperado: caramelo', 'Durazno', 'Cacao'] },
      kgTotal: 250, kgEst: 250, kgLeft: 0, status: 'next',
      roasted: { s12: 19, s2lb: 45 }, green: { perKg: 23 }
    }
  ],

  /* roasted: roasted to order in Huila and shipped by courier. green: unroasted, by the kilo. */
  formats: {
    roasted: {
      label: { en: 'Roasted', es: 'Tostado' },
      sub: { en: 'Roasted to order in Huila', es: 'Tostado al pedido en el Huila' },
      sizes: [
        { id: 's12', en: '12 oz', es: '340 g', g: 340, net: 340.19 },
        { id: 's2lb', en: '2 lb', es: '907 g', g: 907, net: 907.18 }
      ],
      /* each roasted bag takes its green coffee from the lot's single balance:
         ceil(net grams / sellable roast yield). 85 % is a placeholder until the roaster measures it. */
      yield: 0.85,
      grinds: [
        { id: 'whole', en: 'Whole bean', es: 'En grano' },
        { id: 'ground', en: 'Ground', es: 'Molido' }
      ]
    },
    green: {
      label: { en: 'Green', es: 'Verde' },
      sub: { en: 'Unroasted, by the kilo', es: 'Sin tostar, por kilo' },
      sizes: [
        { id: 'k1', kg: 1, off: 0 },
        { id: 'k5', kg: 5, off: 0.05 },
        { id: 'k10', kg: 10, off: 0.1 }
      ],
      /* 35 kg boxes are quoted separately, outside the standard purchase */
      boxKg: 35, boxOff: 0.15, boxQuoteOnly: true
    }
  },

  promise: [
    { icon: 'leaf', en: 'Only coffee the farm has today', es: 'Solo café que la finca tiene hoy' },
    { icon: 'clock', en: 'The grower confirms within 24 h', es: 'El caficultor confirma en 24 h' },
    { icon: 'truck', en: 'Ships direct from Colombia', es: 'Sale directo desde Colombia' },
    { icon: 'shield', en: 'Charged only if the farm confirms. If not, the hold is cancelled', es: 'Se cobra solo si la finca confirma. Si no, se anula la retención' }
  ],

  steps: [
    { en: 'You order a lot', es: 'Pides un lote',
      den: 'Each lot is a separate order. Your bank may show a hold; it is not a charge yet.', des: 'Cada lote es un pedido aparte. Tu banco puede mostrar una retención; todavía no es un cobro.' },
    { en: 'The grower confirms', es: 'El caficultor confirma',
      den: 'We tell the farm right away. If it confirms within 24 h, we charge; if not, we cancel the hold.', des: 'Avisamos a la finca de inmediato. Si confirma en 24 h, cobramos; si no, anulamos la retención.' },
    { en: 'It ships from Huila', es: 'Sale desde el Huila',
      den: 'Roasted to order (or packed green) and sent by courier with tracking.', des: 'Se tuesta al pedido (o se empaca en verde) y sale por mensajería con guía.' },
    { en: 'It reaches your door', es: 'Llega a tu puerta',
      den: 'About 6 to 10 business days to the US.', des: 'Entre 6 y 10 días hábiles a Estados Unidos, aprox.' }
  ],

  shipping: {
    en: 'Leaves Colombia with tracking. Confirm your destination to see shipping, charges and dates for each lot.',
    es: 'Sale de Colombia con guía. Confirma tu destino para ver envío, cargos y fechas de cada lote.'
  },
  refund: {
    en: 'If the farm does not confirm within 24 h, we cancel the authorization and nothing is charged. Your bank may take a few days to release it.',
    es: 'Si la finca no confirma en 24 h, anulamos la autorización y no se cobra nada. Tu banco puede tardar unos días en liberarla.'
  },
  growerCta: {
    en: 'Do you grow coffee in Colombia? Offer your lots',
    es: '¿Cultivas café en Colombia? Ofrece tus lotes'
  },

  /* the date the sample stock figures refer to (Colombia time); stamps older than staleHours ask the farm to reconfirm */
  asOf: '2026-12-13T10:00', staleHours: 72,

  /* who does what. Square brackets = still to be confirmed by Juanito before selling */
  parties: {
    seller: { en: 'Juanito Coffee [legal entity to confirm]', es: 'Juanito Coffee [entidad por confirmar]' },
    roaster: { en: '[Roaster to confirm]', es: '[Tostador por confirmar]' },
    shipper: { en: '[Logistics operator to confirm]', es: '[Operador por confirmar]' },
    importer: { en: '[Importer of record to confirm]', es: '[Importador por confirmar]' }
  },

  /* destinations offered at checkout. Amounts are examples until real quotes exist. */
  destinations: [
    { id: 'us', en: 'United States · lower 48 states', es: 'Estados Unidos · 48 estados contiguos', ship: { base: 16, perKg: 6 }, taxRate: 0.06, imp: 'included', days: [6, 10] },
    { id: 'us-hi', en: 'United States · Hawaii', es: 'Estados Unidos · Hawái', ship: { base: 24, perKg: 9 }, taxRate: 0.045, imp: 'included', days: [8, 12], noGreen: true },
    { id: 'us-pr', en: 'United States · Puerto Rico', es: 'Estados Unidos · Puerto Rico', ship: { base: 22, perKg: 8 }, taxRate: 0.115, imp: 'included', days: [8, 12], noGreen: true },
    { id: 'co', en: 'Colombia', es: 'Colombia', ship: { base: 5, perKg: 1.5 }, taxRate: 0, imp: 'none', days: [2, 4] },
    { id: 'other', en: 'Another country', es: 'Otro país', closed: true }
  ],
  roastDays: 2, packDays: 1
};
