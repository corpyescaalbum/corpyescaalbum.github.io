const WHATSAPP_NUMBER = "584121054024";
const STORAGE_PROJECTS_KEY = "corpyesca_projects_v13";
const STORAGE_VIDEOS_KEY = "corpyesca_videos_v13";
const ADMIN_HASH = "#admin-corpyesca";

const CATEGORY_LABELS = {
  "minimalista": "Drywall minimalista y contemporáneo",
  "industrial": "Drywall industrial",
  "nordico": "Drywall nórdico escandinavo"
};

const DEFAULT_PROJECTS = [
  {
    "id": "min-1",
    "title": "Cielo Raso y Acabado Minimalista Contemporáneo #1",
    "category": "minimalista",
    "categoryLabel": "Drywall minimalista y contemporáneo",
    "location": "Ciudad Ojeda, Zulia",
    "specs": "Placa de yeso 1/2'' • Perfilería metálica • Acabado liso e iluminación LED",
    "description": "Diseño arquitectónico en drywall con líneas limpias, acabado liso de alta precisión e iluminación integrada.",
    "image": "assets/min-1.jpg"
  },
  {
    "id": "min-2",
    "title": "Cielo Raso y Acabado Minimalista Contemporáneo #2",
    "category": "minimalista",
    "categoryLabel": "Drywall minimalista y contemporáneo",
    "location": "Ciudad Ojeda, Zulia",
    "specs": "Placa de yeso 1/2'' • Perfilería metálica • Acabado liso e iluminación LED",
    "description": "Diseño arquitectónico en drywall con líneas limpias, acabado liso de alta precisión e iluminación integrada.",
    "image": "assets/min-2.jpg"
  },
  {
    "id": "min-3",
    "title": "Cielo Raso y Acabado Minimalista Contemporáneo #3",
    "category": "minimalista",
    "categoryLabel": "Drywall minimalista y contemporáneo",
    "location": "Ciudad Ojeda, Zulia",
    "specs": "Placa de yeso 1/2'' • Perfilería metálica • Acabado liso e iluminación LED",
    "description": "Diseño arquitectónico en drywall con líneas limpias, acabado liso de alta precisión e iluminación integrada.",
    "image": "assets/min-3.jpg"
  },
  {
    "id": "min-4",
    "title": "Cielo Raso y Acabado Minimalista Contemporáneo #4",
    "category": "minimalista",
    "categoryLabel": "Drywall minimalista y contemporáneo",
    "location": "Ciudad Ojeda, Zulia",
    "specs": "Placa de yeso 1/2'' • Perfilería metálica • Acabado liso e iluminación LED",
    "description": "Diseño arquitectónico en drywall con líneas limpias, acabado liso de alta precisión e iluminación integrada.",
    "image": "assets/min-4.jpg"
  },
  {
    "id": "min-5",
    "title": "Cielo Raso y Acabado Minimalista Contemporáneo #5",
    "category": "minimalista",
    "categoryLabel": "Drywall minimalista y contemporáneo",
    "location": "Ciudad Ojeda, Zulia",
    "specs": "Placa de yeso 1/2'' • Perfilería metálica • Acabado liso e iluminación LED",
    "description": "Diseño arquitectónico en drywall con líneas limpias, acabado liso de alta precisión e iluminación integrada.",
    "image": "assets/min-5.jpg"
  },
  {
    "id": "min-6",
    "title": "Cielo Raso y Acabado Minimalista Contemporáneo #6",
    "category": "minimalista",
    "categoryLabel": "Drywall minimalista y contemporáneo",
    "location": "Ciudad Ojeda, Zulia",
    "specs": "Placa de yeso 1/2'' • Perfilería metálica • Acabado liso e iluminación LED",
    "description": "Diseño arquitectónico en drywall con líneas limpias, acabado liso de alta precisión e iluminación integrada.",
    "image": "assets/min-6.jpg"
  },
  {
    "id": "min-7",
    "title": "Cielo Raso y Acabado Minimalista Contemporáneo #7",
    "category": "minimalista",
    "categoryLabel": "Drywall minimalista y contemporáneo",
    "location": "Ciudad Ojeda, Zulia",
    "specs": "Placa de yeso 1/2'' • Perfilería metálica • Acabado liso e iluminación LED",
    "description": "Diseño arquitectónico en drywall con líneas limpias, acabado liso de alta precisión e iluminación integrada.",
    "image": "assets/min-7.jpg"
  },
  {
    "id": "min-8",
    "title": "Cielo Raso y Acabado Minimalista Contemporáneo #8",
    "category": "minimalista",
    "categoryLabel": "Drywall minimalista y contemporáneo",
    "location": "Ciudad Ojeda, Zulia",
    "specs": "Placa de yeso 1/2'' • Perfilería metálica • Acabado liso e iluminación LED",
    "description": "Diseño arquitectónico en drywall con líneas limpias, acabado liso de alta precisión e iluminación integrada.",
    "image": "assets/min-8.jpg"
  },
  {
    "id": "min-9",
    "title": "Cielo Raso y Acabado Minimalista Contemporáneo #9",
    "category": "minimalista",
    "categoryLabel": "Drywall minimalista y contemporáneo",
    "location": "Ciudad Ojeda, Zulia",
    "specs": "Placa de yeso 1/2'' • Perfilería metálica • Acabado liso e iluminación LED",
    "description": "Diseño arquitectónico en drywall con líneas limpias, acabado liso de alta precisión e iluminación integrada.",
    "image": "assets/min-9.jpg"
  },
  {
    "id": "min-10",
    "title": "Cielo Raso y Acabado Minimalista Contemporáneo #10",
    "category": "minimalista",
    "categoryLabel": "Drywall minimalista y contemporáneo",
    "location": "Ciudad Ojeda, Zulia",
    "specs": "Placa de yeso 1/2'' • Perfilería metálica • Acabado liso e iluminación LED",
    "description": "Diseño arquitectónico en drywall con líneas limpias, acabado liso de alta precisión e iluminación integrada.",
    "image": "assets/min-10.jpg"
  },
  {
    "id": "min-11",
    "title": "Cielo Raso y Acabado Minimalista Contemporáneo #11",
    "category": "minimalista",
    "categoryLabel": "Drywall minimalista y contemporáneo",
    "location": "Ciudad Ojeda, Zulia",
    "specs": "Placa de yeso 1/2'' • Perfilería metálica • Acabado liso e iluminación LED",
    "description": "Diseño arquitectónico en drywall con líneas limpias, acabado liso de alta precisión e iluminación integrada.",
    "image": "assets/min-11.jpg"
  },
  {
    "id": "min-12",
    "title": "Cielo Raso y Acabado Minimalista Contemporáneo #12",
    "category": "minimalista",
    "categoryLabel": "Drywall minimalista y contemporáneo",
    "location": "Ciudad Ojeda, Zulia",
    "specs": "Placa de yeso 1/2'' • Perfilería metálica • Acabado liso e iluminación LED",
    "description": "Diseño arquitectónico en drywall con líneas limpias, acabado liso de alta precisión e iluminación integrada.",
    "image": "assets/min-12.jpg"
  },
  {
    "id": "min-13",
    "title": "Cielo Raso y Acabado Minimalista Contemporáneo #13",
    "category": "minimalista",
    "categoryLabel": "Drywall minimalista y contemporáneo",
    "location": "Ciudad Ojeda, Zulia",
    "specs": "Placa de yeso 1/2'' • Perfilería metálica • Acabado liso e iluminación LED",
    "description": "Diseño arquitectónico en drywall con líneas limpias, acabado liso de alta precisión e iluminación integrada.",
    "image": "assets/min-13.jpg"
  },
  {
    "id": "min-14",
    "title": "Cielo Raso y Acabado Minimalista Contemporáneo #14",
    "category": "minimalista",
    "categoryLabel": "Drywall minimalista y contemporáneo",
    "location": "Ciudad Ojeda, Zulia",
    "specs": "Placa de yeso 1/2'' • Perfilería metálica • Acabado liso e iluminación LED",
    "description": "Diseño arquitectónico en drywall con líneas limpias, acabado liso de alta precisión e iluminación integrada.",
    "image": "assets/min-14.jpg"
  },
  {
    "id": "min-15",
    "title": "Cielo Raso y Acabado Minimalista Contemporáneo #15",
    "category": "minimalista",
    "categoryLabel": "Drywall minimalista y contemporáneo",
    "location": "Ciudad Ojeda, Zulia",
    "specs": "Placa de yeso 1/2'' • Perfilería metálica • Acabado liso e iluminación LED",
    "description": "Diseño arquitectónico en drywall con líneas limpias, acabado liso de alta precisión e iluminación integrada.",
    "image": "assets/min-15.jpg"
  },
  {
    "id": "min-16",
    "title": "Cielo Raso y Acabado Minimalista Contemporáneo #16",
    "category": "minimalista",
    "categoryLabel": "Drywall minimalista y contemporáneo",
    "location": "Ciudad Ojeda, Zulia",
    "specs": "Placa de yeso 1/2'' • Perfilería metálica • Acabado liso e iluminación LED",
    "description": "Diseño arquitectónico en drywall con líneas limpias, acabado liso de alta precisión e iluminación integrada.",
    "image": "assets/min-16.jpg"
  },
  {
    "id": "min-17",
    "title": "Cielo Raso y Acabado Minimalista Contemporáneo #17",
    "category": "minimalista",
    "categoryLabel": "Drywall minimalista y contemporáneo",
    "location": "Ciudad Ojeda, Zulia",
    "specs": "Placa de yeso 1/2'' • Perfilería metálica • Acabado liso e iluminación LED",
    "description": "Diseño arquitectónico en drywall con líneas limpias, acabado liso de alta precisión e iluminación integrada.",
    "image": "assets/min-17.jpg"
  },
  {
    "id": "min-18",
    "title": "Cielo Raso y Acabado Minimalista Contemporáneo #18",
    "category": "minimalista",
    "categoryLabel": "Drywall minimalista y contemporáneo",
    "location": "Ciudad Ojeda, Zulia",
    "specs": "Placa de yeso 1/2'' • Perfilería metálica • Acabado liso e iluminación LED",
    "description": "Diseño arquitectónico en drywall con líneas limpias, acabado liso de alta precisión e iluminación integrada.",
    "image": "assets/min-18.jpg"
  },
  {
    "id": "min-19",
    "title": "Cielo Raso y Acabado Minimalista Contemporáneo #19",
    "category": "minimalista",
    "categoryLabel": "Drywall minimalista y contemporáneo",
    "location": "Ciudad Ojeda, Zulia",
    "specs": "Placa de yeso 1/2'' • Perfilería metálica • Acabado liso e iluminación LED",
    "description": "Diseño arquitectónico en drywall con líneas limpias, acabado liso de alta precisión e iluminación integrada.",
    "image": "assets/min-19.jpg"
  },
  {
    "id": "min-20",
    "title": "Cielo Raso y Acabado Minimalista Contemporáneo #20",
    "category": "minimalista",
    "categoryLabel": "Drywall minimalista y contemporáneo",
    "location": "Ciudad Ojeda, Zulia",
    "specs": "Placa de yeso 1/2'' • Perfilería metálica • Acabado liso e iluminación LED",
    "description": "Diseño arquitectónico en drywall con líneas limpias, acabado liso de alta precisión e iluminación integrada.",
    "image": "assets/min-20.jpg"
  },
  {
    "id": "min-21",
    "title": "Cielo Raso y Acabado Minimalista Contemporáneo #21",
    "category": "minimalista",
    "categoryLabel": "Drywall minimalista y contemporáneo",
    "location": "Ciudad Ojeda, Zulia",
    "specs": "Placa de yeso 1/2'' • Perfilería metálica • Acabado liso e iluminación LED",
    "description": "Diseño arquitectónico en drywall con líneas limpias, acabado liso de alta precisión e iluminación integrada.",
    "image": "assets/min-21.jpg"
  },
  {
    "id": "min-22",
    "title": "Cielo Raso y Acabado Minimalista Contemporáneo #22",
    "category": "minimalista",
    "categoryLabel": "Drywall minimalista y contemporáneo",
    "location": "Ciudad Ojeda, Zulia",
    "specs": "Placa de yeso 1/2'' • Perfilería metálica • Acabado liso e iluminación LED",
    "description": "Diseño arquitectónico en drywall con líneas limpias, acabado liso de alta precisión e iluminación integrada.",
    "image": "assets/min-22.jpg"
  },
  {
    "id": "min-23",
    "title": "Cielo Raso y Acabado Minimalista Contemporáneo #23",
    "category": "minimalista",
    "categoryLabel": "Drywall minimalista y contemporáneo",
    "location": "Ciudad Ojeda, Zulia",
    "specs": "Placa de yeso 1/2'' • Perfilería metálica • Acabado liso e iluminación LED",
    "description": "Diseño arquitectónico en drywall con líneas limpias, acabado liso de alta precisión e iluminación integrada.",
    "image": "assets/min-23.jpg"
  },
  {
    "id": "min-24",
    "title": "Cielo Raso y Acabado Minimalista Contemporáneo #24",
    "category": "minimalista",
    "categoryLabel": "Drywall minimalista y contemporáneo",
    "location": "Ciudad Ojeda, Zulia",
    "specs": "Placa de yeso 1/2'' • Perfilería metálica • Acabado liso e iluminación LED",
    "description": "Diseño arquitectónico en drywall con líneas limpias, acabado liso de alta precisión e iluminación integrada.",
    "image": "assets/min-24.jpg"
  },
  {
    "id": "min-25",
    "title": "Cielo Raso y Acabado Minimalista Contemporáneo #25",
    "category": "minimalista",
    "categoryLabel": "Drywall minimalista y contemporáneo",
    "location": "Ciudad Ojeda, Zulia",
    "specs": "Placa de yeso 1/2'' • Perfilería metálica • Acabado liso e iluminación LED",
    "description": "Diseño arquitectónico en drywall con líneas limpias, acabado liso de alta precisión e iluminación integrada.",
    "image": "assets/min-25.jpg"
  },
  {
    "id": "min-26",
    "title": "Cielo Raso y Acabado Minimalista Contemporáneo #26",
    "category": "minimalista",
    "categoryLabel": "Drywall minimalista y contemporáneo",
    "location": "Ciudad Ojeda, Zulia",
    "specs": "Placa de yeso 1/2'' • Perfilería metálica • Acabado liso e iluminación LED",
    "description": "Diseño arquitectónico en drywall con líneas limpias, acabado liso de alta precisión e iluminación integrada.",
    "image": "assets/min-26.jpg"
  },
  {
    "id": "min-27",
    "title": "Cielo Raso y Acabado Minimalista Contemporáneo #27",
    "category": "minimalista",
    "categoryLabel": "Drywall minimalista y contemporáneo",
    "location": "Ciudad Ojeda, Zulia",
    "specs": "Placa de yeso 1/2'' • Perfilería metálica • Acabado liso e iluminación LED",
    "description": "Diseño arquitectónico en drywall con líneas limpias, acabado liso de alta precisión e iluminación integrada.",
    "image": "assets/min-27.jpg"
  },
  {
    "id": "min-28",
    "title": "Cielo Raso y Acabado Minimalista Contemporáneo #28",
    "category": "minimalista",
    "categoryLabel": "Drywall minimalista y contemporáneo",
    "location": "Ciudad Ojeda, Zulia",
    "specs": "Placa de yeso 1/2'' • Perfilería metálica • Acabado liso e iluminación LED",
    "description": "Diseño arquitectónico en drywall con líneas limpias, acabado liso de alta precisión e iluminación integrada.",
    "image": "assets/min-28.jpg"
  },
  {
    "id": "min-29",
    "title": "Cielo Raso y Acabado Minimalista Contemporáneo #29",
    "category": "minimalista",
    "categoryLabel": "Drywall minimalista y contemporáneo",
    "location": "Ciudad Ojeda, Zulia",
    "specs": "Placa de yeso 1/2'' • Perfilería metálica • Acabado liso e iluminación LED",
    "description": "Diseño arquitectónico en drywall con líneas limpias, acabado liso de alta precisión e iluminación integrada.",
    "image": "assets/min-29.jpg"
  },
  {
    "id": "ind-1",
    "title": "Muro de Drywall Resistente a la Humedad con Nichos y Soporte TV",
    "category": "industrial",
    "categoryLabel": "Drywall industrial",
    "location": "Ciudad Ojeda, Zulia",
    "specs": "Placa verde antihumedad • Estructura metálica • Nichos empotrados",
    "description": "Tabique estructural en placa verde con nichos verticales y horizontales, soporte de TV y cajetines eléctricos en obra.",
    "image": "assets/ind-1.jpg"
  },
  {
    "id": "ind-2",
    "title": "Muro de Entretenimiento con Hornacinas e Iluminación Puntual",
    "category": "industrial",
    "categoryLabel": "Drywall industrial",
    "location": "Ciudad Ojeda, Zulia",
    "specs": "Placa de yeso • Hornacinas laterales • Spots empotrados",
    "description": "Muro divisorio y decorativo con nichos laterales, repisa inferior corrida e iluminación cálida puntual.",
    "image": "assets/ind-2.jpg"
  },
  {
    "id": "ind-3",
    "title": "Encintado y Masillado de Juntas en Cielo Raso y Muros Amplios",
    "category": "industrial",
    "categoryLabel": "Drywall industrial",
    "location": "Ciudad Ojeda, Zulia",
    "specs": "Placa de yeso • Cinta y masilla en juntas • Cielo raso con spots",
    "description": "Tratamiento de juntas con cinta y masilla en cielo raso y paredes de gran formato listo para lijado y pintura.",
    "image": "assets/ind-3.jpg"
  },
  {
    "id": "ind-4",
    "title": "Estructura Metálica de Tabique y Acabado Final con Foseado LED",
    "category": "industrial",
    "categoryLabel": "Drywall industrial",
    "location": "Ciudad Ojeda, Zulia",
    "specs": "Perfilería galvanizada • Canalización eléctrica • Foseado y spots",
    "description": "Comparativa de entramado metálico con tubería eléctrica y resultado terminado con nichos y luz indirecta cálida.",
    "image": "assets/ind-4.jpg"
  },
  {
    "id": "ind-5",
    "title": "Tabique en Placa Verde con Vano de Puerta en Proceso de Obra",
    "category": "industrial",
    "categoryLabel": "Drywall industrial",
    "location": "Ciudad Ojeda, Zulia",
    "specs": "Placa verde • Estructura de acero • Vano de acceso",
    "description": "Instalación de tabique en placa verde en zona de paso y vano de puerta con fijación perimetral.",
    "image": "assets/ind-5.jpg"
  },
  {
    "id": "ind-6",
    "title": "Estructura de Techo Suspendido y Tabiques Divisorios Comerciales",
    "category": "industrial",
    "categoryLabel": "Drywall industrial",
    "location": "Ciudad Ojeda, Zulia",
    "specs": "Perfilería metálica comercial • Tabiques en yeso • Instalaciones aéreas",
    "description": "Armado estructural de parrilla de cielo raso suspendido y divisiones en placa de yeso para áreas comerciales o de oficina.",
    "image": "assets/ind-6.jpg"
  },
  {
    "id": "ind-7",
    "title": "Entramado Metálico para Divisiones y Cubículos en Interior",
    "category": "industrial",
    "categoryLabel": "Drywall industrial",
    "location": "Ciudad Ojeda, Zulia",
    "specs": "Parantes y rieles metálicos • Modulación interior • Acabado liso",
    "description": "Estructura de acero galvanizado configurando espacios y divisiones interiores antes del emplacado.",
    "image": "assets/ind-7.jpg"
  },
  {
    "id": "ind-8",
    "title": "Tabique con Vano Rectangular y Arco en Placa de Yeso",
    "category": "industrial",
    "categoryLabel": "Drywall industrial",
    "location": "Ciudad Ojeda, Zulia",
    "specs": "Placa de yeso • Vano tipo pasaplatos • Arco superior",
    "description": "Divisiones en placa de yeso con abertura rectangular amplia y vano de paso con remate en arco.",
    "image": "assets/ind-8.jpg"
  },
  {
    "id": "ind-9",
    "title": "Tabiquería Comercial con Masillado y Cielo Raso Reticular",
    "category": "industrial",
    "categoryLabel": "Drywall industrial",
    "location": "Ciudad Ojeda, Zulia",
    "specs": "Placa de yeso • Masillado de juntas • Cielo raso modular",
    "description": "Tabiques divisorios en placa de yeso con tratamiento de juntas y cielo raso reticular en espacio comercial.",
    "image": "assets/ind-9.jpg"
  },
  {
    "id": "ind-10",
    "title": "Muro de Hornacinas con Revestimiento en Piedra y Spots Cálidos",
    "category": "industrial",
    "categoryLabel": "Drywall industrial",
    "location": "Ciudad Ojeda, Zulia",
    "specs": "Placa de yeso • Nichos múltiples • Luminarias empotradas",
    "description": "Muro decorativo en drywall con hornacinas escalonadas, enchape en piedra natural y focos puntuales.",
    "image": "assets/ind-10.jpg"
  },
  {
    "id": "ind-11",
    "title": "Divisiones Interiores en Drywall con Vanos de Puerta y Ventana",
    "category": "industrial",
    "categoryLabel": "Drywall industrial",
    "location": "Ciudad Ojeda, Zulia",
    "specs": "Placa de yeso • Vanos modulados • Cinta y masilla",
    "description": "Estructura de tabiques interiores con aberturas para puertas y ventanas en proceso de acabado de juntas.",
    "image": "assets/ind-11.jpg"
  },
  {
    "id": "ind-12",
    "title": "Tabique con Vano Curvo y Puntos Eléctricos en Proceso de Acabado",
    "category": "industrial",
    "categoryLabel": "Drywall industrial",
    "location": "Ciudad Ojeda, Zulia",
    "specs": "Placa de yeso • Remate curvo • Canalización empotrada",
    "description": "Tabiques en placa de yeso con vano de paso redondeado, cajetines eléctricos y masillado inicial.",
    "image": "assets/ind-12.jpg"
  },
  {
    "id": "ind-13",
    "title": "Entramado Metálico de Tabiquería en Nave o Local Comercial",
    "category": "industrial",
    "categoryLabel": "Drywall industrial",
    "location": "Ciudad Ojeda, Zulia",
    "specs": "Perfilería metálica • Modulación estructural • Instalación interior",
    "description": "Armado de parantes y rieles de acero galvanizado para divisiones internas en área de trabajo.",
    "image": "assets/ind-13.jpg"
  },
  {
    "id": "ind-14",
    "title": "Tabiques Divisorios en Placa de Yeso con Dintel y Spot de Techo",
    "category": "industrial",
    "categoryLabel": "Drywall industrial",
    "location": "Ciudad Ojeda, Zulia",
    "specs": "Placa de yeso • Dintel continuo • Luminaria puntual",
    "description": "Divisiones en placa de yeso con amplio vano central, dintel corrido y acabado listo para pintura.",
    "image": "assets/ind-14.jpg"
  },
  {
    "id": "ind-15",
    "title": "Cielo Raso Registrable con Placas Acústicas y Tabique de Acceso",
    "category": "industrial",
    "categoryLabel": "Drywall industrial",
    "location": "Ciudad Ojeda, Zulia",
    "specs": "Cielo raso registrable • Perfilería metálica • Tabique con puerta",
    "description": "Instalación de cielo raso modular con placas desmontables y tabique en placa de yeso con vano de puerta.",
    "image": "assets/ind-15.jpg"
  },
  {
    "id": "ind-16",
    "title": "Estructura Metálica de Trasdosado sobre Muro de Ladrillo",
    "category": "industrial",
    "categoryLabel": "Drywall industrial",
    "location": "Ciudad Ojeda, Zulia",
    "specs": "Parantes galvanizados • Fijación horizontal • Trasdosado interior",
    "description": "Montaje de entramado metálico para trasdosado y nivelación interior frente a muro de bloque/ladrillo.",
    "image": "assets/ind-16.jpg"
  },
  {
    "id": "ind-17",
    "title": "Parrilla Metálica de Techo y Tabiques Divisorios con Masillado",
    "category": "industrial",
    "categoryLabel": "Drywall industrial",
    "location": "Ciudad Ojeda, Zulia",
    "specs": "Perfilería metálica • Tabiques en yeso • Instalaciones aéreas",
    "description": "Estructura metálica suspendida y tabiques divisorios en placa de yeso con tratamiento de juntas en espacio amplio.",
    "image": "assets/ind-17.jpg"
  },
  {
    "id": "ind-18",
    "title": "Muro con Nichos Horizontales Iluminados y Vano en Arco",
    "category": "industrial",
    "categoryLabel": "Drywall industrial",
    "location": "Ciudad Ojeda, Zulia",
    "specs": "Placa de yeso • Nichos con tira LED • Vano en arco",
    "description": "Muro decorativo en drywall con hornacinas horizontales iluminadas con luz cálida y acceso abovedado.",
    "image": "assets/ind-18.jpg"
  },
  {
    "id": "ind-19",
    "title": "Entramado Metálico de Cielo Raso Suspendido en Obra",
    "category": "industrial",
    "categoryLabel": "Drywall industrial",
    "location": "Ciudad Ojeda, Zulia",
    "specs": "Parantes y soleras metálicas • Suspensión de techo • Acabado liso",
    "description": "Armado de estructura metálica de cielo raso suspendido antes del emplacado en zona interior.",
    "image": "assets/ind-19.jpg"
  },
  {
    "id": "ind-20",
    "title": "Muro de Hornacinas Horizontales en Azul Oscuro con Spots",
    "category": "industrial",
    "categoryLabel": "Drywall industrial",
    "location": "Ciudad Ojeda, Zulia",
    "specs": "Placa de yeso • Hornacinas corridas • Luminarias empotradas",
    "description": "Tabique en drywall con doble nicho horizontal empotrado, acabado en azul profundo e iluminación puntual cálida.",
    "image": "assets/ind-20.jpg"
  },
  {
    "id": "ind-21",
    "title": "Cielo Raso Perimetral con Cajón Central Estructural",
    "category": "industrial",
    "categoryLabel": "Drywall industrial",
    "location": "Ciudad Ojeda, Zulia",
    "specs": "Placa de yeso • Cielo raso perimetral • Tabiquería con vanos",
    "description": "Cielo raso perimetral en placa de yeso con foso central y divisiones interiores con vanos en proceso de acabado.",
    "image": "assets/ind-21.jpg"
  },
  {
    "id": "ind-22",
    "title": "Estructura Metálica Divisoria en Dormitorio con Ventanal",
    "category": "industrial",
    "categoryLabel": "Drywall industrial",
    "location": "Ciudad Ojeda, Zulia",
    "specs": "Perfilería galvanizada • División interior • Vano de acceso",
    "description": "Montaje de entramado metálico para dividir ambientes interiores manteniendo la iluminación natural del ventanal.",
    "image": "assets/ind-22.jpg"
  },
  {
    "id": "ind-23",
    "title": "Entramado Metálico para Divisiones de Oficina y Cielo Raso Modular",
    "category": "industrial",
    "categoryLabel": "Drywall industrial",
    "location": "Ciudad Ojeda, Zulia",
    "specs": "Perfilería metálica • Cielo raso registrable • Modulación de oficinas",
    "description": "Estructura metálica de tabiques y antepecho integrada a cielo raso modular con luminarias en área de oficinas.",
    "image": "assets/ind-23.jpg"
  },
  {
    "id": "ind-24",
    "title": "Estructura de Tabiques Metálicos en Esquina para Áreas de Trabajo",
    "category": "industrial",
    "categoryLabel": "Drywall industrial",
    "location": "Ciudad Ojeda, Zulia",
    "specs": "Parantes y rieles metálicos • Distribución en esquina • Acabado liso",
    "description": "Armado de esqueleto metálico en drywall delimitando zonas de trabajo y circulación en espacio interior.",
    "image": "assets/ind-24.jpg"
  },
  {
    "id": "ind-25",
    "title": "Cielo Raso y Tabiques con Encintado y Vanos con Ventanales",
    "category": "industrial",
    "categoryLabel": "Drywall industrial",
    "location": "Ciudad Ojeda, Zulia",
    "specs": "Placa de yeso • Cinta y masilla • Vanos de iluminación",
    "description": "Tratamiento de juntas en cielo raso y muros divisorios con aberturas hacia ventanales en espacio amplio.",
    "image": "assets/ind-25.jpg"
  },
  {
    "id": "ind-26",
    "title": "Entramado Metálico para Trasdosado sobre Muro de Bloque",
    "category": "industrial",
    "categoryLabel": "Drywall industrial",
    "location": "Ciudad Ojeda, Zulia",
    "specs": "Parantes galvanizados • Canalización eléctrica • Placa de yeso",
    "description": "Montaje de estructura metálica y emplacado parcial frente a muro de bloque con instalaciones empotradas.",
    "image": "assets/ind-26.jpg"
  },
  {
    "id": "ind-27",
    "title": "Tabiques en Estructura Metálica con Emplacado Parcial Interior",
    "category": "industrial",
    "categoryLabel": "Drywall industrial",
    "location": "Ciudad Ojeda, Zulia",
    "specs": "Perfilería metálica • Placa de yeso • División de ambientes",
    "description": "Estructura metálica de tabiques divisorios en avance de emplacado dentro de local u oficina.",
    "image": "assets/ind-27.jpg"
  },
  {
    "id": "ind-28",
    "title": "Cielo Raso con Foseados Lineales y Muros con Cinta y Masilla",
    "category": "industrial",
    "categoryLabel": "Drywall industrial",
    "location": "Ciudad Ojeda, Zulia",
    "specs": "Placa de yeso • Foseados de techo • Tratamiento de juntas",
    "description": "Cielo raso con foseados corridos y muros en proceso de masillado previo al lijado y pintura.",
    "image": "assets/ind-28.jpg"
  },
  {
    "id": "ind-29",
    "title": "Tabique con Canalización Eléctrica y Muro con Nichos LED Cálidos",
    "category": "industrial",
    "categoryLabel": "Drywall industrial",
    "location": "Ciudad Ojeda, Zulia",
    "specs": "Perfilería metálica • Tubería eléctrica • Nichos y foseado LED",
    "description": "Comparativa de tabique estructurado con instalaciones eléctricas y acabado final con nichos, luz LED y spots.",
    "image": "assets/ind-29.jpg"
  },
  {
    "id": "ind-30",
    "title": "Muros Divisorios y Cielo Raso con Masillado y Vano de Acceso",
    "category": "industrial",
    "categoryLabel": "Drywall industrial",
    "location": "Ciudad Ojeda, Zulia",
    "specs": "Placa de yeso • Cinta y masilla • Cajetines eléctricos",
    "description": "Tabiques perimetrales y cielo raso con masillado de juntas, vano de puerta y puntos eléctricos listos para acabado.",
    "image": "assets/ind-30.jpg"
  },
  {
    "id": "ind-31",
    "title": "Cielo Raso Flotante con Foseado Perimetral y Muro de TV con Nichos",
    "category": "industrial",
    "categoryLabel": "Drywall industrial",
    "location": "Ciudad Ojeda, Zulia",
    "specs": "Cajón flotante • Foseado LED • Nichos laterales con spots",
    "description": "Cielo raso suspendido rectangular con iluminación indirecta perimetral combinado con muro de nichos y spots cálidos.",
    "image": "assets/ind-31.jpg"
  },
  {
    "id": "ind-32",
    "title": "Pasillo con Tabiques Metálicos y Placas en Estructura de Cerchas",
    "category": "industrial",
    "categoryLabel": "Drywall industrial",
    "location": "Ciudad Ojeda, Zulia",
    "specs": "Perfilería metálica • Canalización amarilla • Galpón o nave",
    "description": "Armado de tabiques en perfilería metálica y placas a lo largo de pasillo bajo estructura de cerchas metálicas.",
    "image": "assets/ind-32.jpg"
  },
  {
    "id": "ind-33",
    "title": "Entramado Metálico de Tabique Divisor en Remodelación Interior",
    "category": "industrial",
    "categoryLabel": "Drywall industrial",
    "location": "Ciudad Ojeda, Zulia",
    "specs": "Parantes galvanizados • Modulación vertical • Remodelación de espacios",
    "description": "Montaje de estructura metálica de tabique divisor en remodelación interior junto a ventanal y área de trabajo.",
    "image": "assets/ind-33.jpg"
  },
  {
    "id": "ind-34",
    "title": "Tabiques Emplacados con Masillado de Tornillos y Viga Inferior",
    "category": "industrial",
    "categoryLabel": "Drywall industrial",
    "location": "Ciudad Ojeda, Zulia",
    "specs": "Placa de yeso • Masillado de tornillos • Dintel y vanos amplios",
    "description": "Tabiques divisorios emplacados con tratamiento de tornillos y juntas, dintel corrido y vanos amplios hacia áreas contiguas.",
    "image": "assets/ind-34.jpg"
  },
  {
    "id": "nor-49",
    "title": "Ambiente Interior Nórdico Escandinavo #49",
    "category": "nordico",
    "categoryLabel": "Drywall nórdico escandinavo",
    "location": "Ciudad Ojeda, Zulia",
    "specs": "Placa de yeso • Tonos claros y calidez escandinava • Iluminación funcional",
    "description": "Diseño interior en drywall de inspiración nórdica escandinava con ambientes luminosos, líneas limpias y acabado prolijo.",
    "image": "assets/nor-49.jpg"
  },
  {
    "id": "nor-50",
    "title": "Ambiente Interior Nórdico Escandinavo #50",
    "category": "nordico",
    "categoryLabel": "Drywall nórdico escandinavo",
    "location": "Ciudad Ojeda, Zulia",
    "specs": "Placa de yeso • Tonos claros y calidez escandinava • Iluminación funcional",
    "description": "Diseño interior en drywall de inspiración nórdica escandinava con ambientes luminosos, líneas limpias y acabado prolijo.",
    "image": "assets/nor-50.jpg"
  },
  {
    "id": "nor-51",
    "title": "Ambiente Interior Nórdico Escandinavo #51",
    "category": "nordico",
    "categoryLabel": "Drywall nórdico escandinavo",
    "location": "Ciudad Ojeda, Zulia",
    "specs": "Placa de yeso • Tonos claros y calidez escandinava • Iluminación funcional",
    "description": "Diseño interior en drywall de inspiración nórdica escandinava con ambientes luminosos, líneas limpias y acabado prolijo.",
    "image": "assets/nor-51.jpg"
  },
  {
    "id": "nor-52",
    "title": "Ambiente Interior Nórdico Escandinavo #52",
    "category": "nordico",
    "categoryLabel": "Drywall nórdico escandinavo",
    "location": "Ciudad Ojeda, Zulia",
    "specs": "Placa de yeso • Tonos claros y calidez escandinava • Iluminación funcional",
    "description": "Diseño interior en drywall de inspiración nórdica escandinava con ambientes luminosos, líneas limpias y acabado prolijo.",
    "image": "assets/nor-52.jpg"
  },
  {
    "id": "nor-53",
    "title": "Ambiente Interior Nórdico Escandinavo #53",
    "category": "nordico",
    "categoryLabel": "Drywall nórdico escandinavo",
    "location": "Ciudad Ojeda, Zulia",
    "specs": "Placa de yeso • Tonos claros y calidez escandinava • Iluminación funcional",
    "description": "Diseño interior en drywall de inspiración nórdica escandinava con ambientes luminosos, líneas limpias y acabado prolijo.",
    "image": "assets/nor-53.jpg"
  },
  {
    "id": "nor-54",
    "title": "Ambiente Interior Nórdico Escandinavo #54",
    "category": "nordico",
    "categoryLabel": "Drywall nórdico escandinavo",
    "location": "Ciudad Ojeda, Zulia",
    "specs": "Placa de yeso • Tonos claros y calidez escandinava • Iluminación funcional",
    "description": "Diseño interior en drywall de inspiración nórdica escandinava con ambientes luminosos, líneas limpias y acabado prolijo.",
    "image": "assets/nor-54.jpg"
  },
  {
    "id": "nor-55",
    "title": "Ambiente Interior Nórdico Escandinavo #55",
    "category": "nordico",
    "categoryLabel": "Drywall nórdico escandinavo",
    "location": "Ciudad Ojeda, Zulia",
    "specs": "Placa de yeso • Tonos claros y calidez escandinava • Iluminación funcional",
    "description": "Diseño interior en drywall de inspiración nórdica escandinava con ambientes luminosos, líneas limpias y acabado prolijo.",
    "image": "assets/nor-55.jpg"
  },
  {
    "id": "nor-56",
    "title": "Ambiente Interior Nórdico Escandinavo #56",
    "category": "nordico",
    "categoryLabel": "Drywall nórdico escandinavo",
    "location": "Ciudad Ojeda, Zulia",
    "specs": "Placa de yeso • Tonos claros y calidez escandinava • Iluminación funcional",
    "description": "Diseño interior en drywall de inspiración nórdica escandinava con ambientes luminosos, líneas limpias y acabado prolijo.",
    "image": "assets/nor-56.jpg"
  },
  {
    "id": "nor-57",
    "title": "Ambiente Interior Nórdico Escandinavo #57",
    "category": "nordico",
    "categoryLabel": "Drywall nórdico escandinavo",
    "location": "Ciudad Ojeda, Zulia",
    "specs": "Placa de yeso • Tonos claros y calidez escandinava • Iluminación funcional",
    "description": "Diseño interior en drywall de inspiración nórdica escandinava con ambientes luminosos, líneas limpias y acabado prolijo.",
    "image": "assets/nor-57.jpg"
  },
  {
    "id": "nor-58",
    "title": "Ambiente Interior Nórdico Escandinavo #58",
    "category": "nordico",
    "categoryLabel": "Drywall nórdico escandinavo",
    "location": "Ciudad Ojeda, Zulia",
    "specs": "Placa de yeso • Tonos claros y calidez escandinava • Iluminación funcional",
    "description": "Diseño interior en drywall de inspiración nórdica escandinava con ambientes luminosos, líneas limpias y acabado prolijo.",
    "image": "assets/nor-58.jpg"
  },
  {
    "id": "nor-59",
    "title": "Ambiente Interior Nórdico Escandinavo #59",
    "category": "nordico",
    "categoryLabel": "Drywall nórdico escandinavo",
    "location": "Ciudad Ojeda, Zulia",
    "specs": "Placa de yeso • Tonos claros y calidez escandinava • Iluminación funcional",
    "description": "Diseño interior en drywall de inspiración nórdica escandinava con ambientes luminosos, líneas limpias y acabado prolijo.",
    "image": "assets/nor-59.jpg"
  },
  {
    "id": "nor-60",
    "title": "Ambiente Interior Nórdico Escandinavo #60",
    "category": "nordico",
    "categoryLabel": "Drywall nórdico escandinavo",
    "location": "Ciudad Ojeda, Zulia",
    "specs": "Placa de yeso • Tonos claros y calidez escandinava • Iluminación funcional",
    "description": "Diseño interior en drywall de inspiración nórdica escandinava con ambientes luminosos, líneas limpias y acabado prolijo.",
    "image": "assets/nor-60.jpg"
  },
  {
    "id": "nor-61",
    "title": "Ambiente Interior Nórdico Escandinavo #61",
    "category": "nordico",
    "categoryLabel": "Drywall nórdico escandinavo",
    "location": "Ciudad Ojeda, Zulia",
    "specs": "Placa de yeso • Tonos claros y calidez escandinava • Iluminación funcional",
    "description": "Diseño interior en drywall de inspiración nórdica escandinava con ambientes luminosos, líneas limpias y acabado prolijo.",
    "image": "assets/nor-61.jpg"
  },
  {
    "id": "nor-62",
    "title": "Ambiente Interior Nórdico Escandinavo #62",
    "category": "nordico",
    "categoryLabel": "Drywall nórdico escandinavo",
    "location": "Ciudad Ojeda, Zulia",
    "specs": "Placa de yeso • Tonos claros y calidez escandinava • Iluminación funcional",
    "description": "Diseño interior en drywall de inspiración nórdica escandinava con ambientes luminosos, líneas limpias y acabado prolijo.",
    "image": "assets/nor-62.jpg"
  },
  {
    "id": "nor-63",
    "title": "Ambiente Interior Nórdico Escandinavo #63",
    "category": "nordico",
    "categoryLabel": "Drywall nórdico escandinavo",
    "location": "Ciudad Ojeda, Zulia",
    "specs": "Placa de yeso • Tonos claros y calidez escandinava • Iluminación funcional",
    "description": "Diseño interior en drywall de inspiración nórdica escandinava con ambientes luminosos, líneas limpias y acabado prolijo.",
    "image": "assets/nor-63.jpg"
  },
  {
    "id": "nor-64",
    "title": "Ambiente Interior Nórdico Escandinavo #64",
    "category": "nordico",
    "categoryLabel": "Drywall nórdico escandinavo",
    "location": "Ciudad Ojeda, Zulia",
    "specs": "Placa de yeso • Tonos claros y calidez escandinava • Iluminación funcional",
    "description": "Diseño interior en drywall de inspiración nórdica escandinava con ambientes luminosos, líneas limpias y acabado prolijo.",
    "image": "assets/nor-64.jpg"
  },
  {
    "id": "nor-65",
    "title": "Ambiente Interior Nórdico Escandinavo #65",
    "category": "nordico",
    "categoryLabel": "Drywall nórdico escandinavo",
    "location": "Ciudad Ojeda, Zulia",
    "specs": "Placa de yeso • Tonos claros y calidez escandinava • Iluminación funcional",
    "description": "Diseño interior en drywall de inspiración nórdica escandinava con ambientes luminosos, líneas limpias y acabado prolijo.",
    "image": "assets/nor-65.jpg"
  },
  {
    "id": "nor-66",
    "title": "Ambiente Interior Nórdico Escandinavo #66",
    "category": "nordico",
    "categoryLabel": "Drywall nórdico escandinavo",
    "location": "Ciudad Ojeda, Zulia",
    "specs": "Placa de yeso • Tonos claros y calidez escandinava • Iluminación funcional",
    "description": "Diseño interior en drywall de inspiración nórdica escandinava con ambientes luminosos, líneas limpias y acabado prolijo.",
    "image": "assets/nor-66.jpg"
  },
  {
    "id": "nor-67",
    "title": "Ambiente Interior Nórdico Escandinavo #67",
    "category": "nordico",
    "categoryLabel": "Drywall nórdico escandinavo",
    "location": "Ciudad Ojeda, Zulia",
    "specs": "Placa de yeso • Tonos claros y calidez escandinava • Iluminación funcional",
    "description": "Diseño interior en drywall de inspiración nórdica escandinava con ambientes luminosos, líneas limpias y acabado prolijo.",
    "image": "assets/nor-67.jpg"
  },
  {
    "id": "nor-68",
    "title": "Ambiente Interior Nórdico Escandinavo #68",
    "category": "nordico",
    "categoryLabel": "Drywall nórdico escandinavo",
    "location": "Ciudad Ojeda, Zulia",
    "specs": "Placa de yeso • Tonos claros y calidez escandinava • Iluminación funcional",
    "description": "Diseño interior en drywall de inspiración nórdica escandinava con ambientes luminosos, líneas limpias y acabado prolijo.",
    "image": "assets/nor-68.jpg"
  },
  {
    "id": "nor-69",
    "title": "Ambiente Interior Nórdico Escandinavo #69",
    "category": "nordico",
    "categoryLabel": "Drywall nórdico escandinavo",
    "location": "Ciudad Ojeda, Zulia",
    "specs": "Placa de yeso • Tonos claros y calidez escandinava • Iluminación funcional",
    "description": "Diseño interior en drywall de inspiración nórdica escandinava con ambientes luminosos, líneas limpias y acabado prolijo.",
    "image": "assets/nor-69.jpg"
  },
  {
    "id": "nor-70",
    "title": "Ambiente Interior Nórdico Escandinavo #70",
    "category": "nordico",
    "categoryLabel": "Drywall nórdico escandinavo",
    "location": "Ciudad Ojeda, Zulia",
    "specs": "Placa de yeso • Tonos claros y calidez escandinava • Iluminación funcional",
    "description": "Diseño interior en drywall de inspiración nórdica escandinava con ambientes luminosos, líneas limpias y acabado prolijo.",
    "image": "assets/nor-70.jpg"
  },
  {
    "id": "nor-71",
    "title": "Ambiente Interior Nórdico Escandinavo #71",
    "category": "nordico",
    "categoryLabel": "Drywall nórdico escandinavo",
    "location": "Ciudad Ojeda, Zulia",
    "specs": "Placa de yeso • Tonos claros y calidez escandinava • Iluminación funcional",
    "description": "Diseño interior en drywall de inspiración nórdica escandinava con ambientes luminosos, líneas limpias y acabado prolijo.",
    "image": "assets/nor-71.jpg"
  },
  {
    "id": "nor-72",
    "title": "Ambiente Interior Nórdico Escandinavo #72",
    "category": "nordico",
    "categoryLabel": "Drywall nórdico escandinavo",
    "location": "Ciudad Ojeda, Zulia",
    "specs": "Placa de yeso • Tonos claros y calidez escandinava • Iluminación funcional",
    "description": "Diseño interior en drywall de inspiración nórdica escandinava con ambientes luminosos, líneas limpias y acabado prolijo.",
    "image": "assets/nor-72.jpg"
  },
  {
    "id": "nor-73",
    "title": "Ambiente Interior Nórdico Escandinavo #73",
    "category": "nordico",
    "categoryLabel": "Drywall nórdico escandinavo",
    "location": "Ciudad Ojeda, Zulia",
    "specs": "Placa de yeso • Tonos claros y calidez escandinava • Iluminación funcional",
    "description": "Diseño interior en drywall de inspiración nórdica escandinava con ambientes luminosos, líneas limpias y acabado prolijo.",
    "image": "assets/nor-73.jpg"
  },
  {
    "id": "nor-74",
    "title": "Ambiente Interior Nórdico Escandinavo #74",
    "category": "nordico",
    "categoryLabel": "Drywall nórdico escandinavo",
    "location": "Ciudad Ojeda, Zulia",
    "specs": "Placa de yeso • Tonos claros y calidez escandinava • Iluminación funcional",
    "description": "Diseño interior en drywall de inspiración nórdica escandinava con ambientes luminosos, líneas limpias y acabado prolijo.",
    "image": "assets/nor-74.jpg"
  },
  {
    "id": "nor-75",
    "title": "Ambiente Interior Nórdico Escandinavo #75",
    "category": "nordico",
    "categoryLabel": "Drywall nórdico escandinavo",
    "location": "Ciudad Ojeda, Zulia",
    "specs": "Placa de yeso • Tonos claros y calidez escandinava • Iluminación funcional",
    "description": "Diseño interior en drywall de inspiración nórdica escandinava con ambientes luminosos, líneas limpias y acabado prolijo.",
    "image": "assets/nor-75.jpg"
  },
  {
    "id": "nor-76",
    "title": "Ambiente Interior Nórdico Escandinavo #76",
    "category": "nordico",
    "categoryLabel": "Drywall nórdico escandinavo",
    "location": "Ciudad Ojeda, Zulia",
    "specs": "Placa de yeso • Tonos claros y calidez escandinava • Iluminación funcional",
    "description": "Diseño interior en drywall de inspiración nórdica escandinava con ambientes luminosos, líneas limpias y acabado prolijo.",
    "image": "assets/nor-76.jpg"
  },
  {
    "id": "nor-77",
    "title": "Ambiente Interior Nórdico Escandinavo #77",
    "category": "nordico",
    "categoryLabel": "Drywall nórdico escandinavo",
    "location": "Ciudad Ojeda, Zulia",
    "specs": "Placa de yeso • Tonos claros y calidez escandinava • Iluminación funcional",
    "description": "Diseño interior en drywall de inspiración nórdica escandinava con ambientes luminosos, líneas limpias y acabado prolijo.",
    "image": "assets/nor-77.jpg"
  },
  {
    "id": "nor-78",
    "title": "Ambiente Interior Nórdico Escandinavo #78",
    "category": "nordico",
    "categoryLabel": "Drywall nórdico escandinavo",
    "location": "Ciudad Ojeda, Zulia",
    "specs": "Placa de yeso • Tonos claros y calidez escandinava • Iluminación funcional",
    "description": "Diseño interior en drywall de inspiración nórdica escandinava con ambientes luminosos, líneas limpias y acabado prolijo.",
    "image": "assets/nor-78.jpg"
  },
  {
    "id": "nor-79",
    "title": "Ambiente Interior Nórdico Escandinavo #79",
    "category": "nordico",
    "categoryLabel": "Drywall nórdico escandinavo",
    "location": "Ciudad Ojeda, Zulia",
    "specs": "Placa de yeso • Tonos claros y calidez escandinava • Iluminación funcional",
    "description": "Diseño interior en drywall de inspiración nórdica escandinava con ambientes luminosos, líneas limpias y acabado prolijo.",
    "image": "assets/nor-79.jpg"
  },
  {
    "id": "nor-80",
    "title": "Ambiente Interior Nórdico Escandinavo #80",
    "category": "nordico",
    "categoryLabel": "Drywall nórdico escandinavo",
    "location": "Ciudad Ojeda, Zulia",
    "specs": "Placa de yeso • Tonos claros y calidez escandinava • Iluminación funcional",
    "description": "Diseño interior en drywall de inspiración nórdica escandinava con ambientes luminosos, líneas limpias y acabado prolijo.",
    "image": "assets/nor-80.jpg"
  },
  {
    "id": "nor-81",
    "title": "Ambiente Interior Nórdico Escandinavo #81",
    "category": "nordico",
    "categoryLabel": "Drywall nórdico escandinavo",
    "location": "Ciudad Ojeda, Zulia",
    "specs": "Placa de yeso • Tonos claros y calidez escandinava • Iluminación funcional",
    "description": "Diseño interior en drywall de inspiración nórdica escandinava con ambientes luminosos, líneas limpias y acabado prolijo.",
    "image": "assets/nor-81.jpg"
  },
  {
    "id": "nor-82",
    "title": "Ambiente Interior Nórdico Escandinavo #82",
    "category": "nordico",
    "categoryLabel": "Drywall nórdico escandinavo",
    "location": "Ciudad Ojeda, Zulia",
    "specs": "Placa de yeso • Tonos claros y calidez escandinava • Iluminación funcional",
    "description": "Diseño interior en drywall de inspiración nórdica escandinava con ambientes luminosos, líneas limpias y acabado prolijo.",
    "image": "assets/nor-82.jpg"
  },
  {
    "id": "nor-83",
    "title": "Ambiente Interior Nórdico Escandinavo #83",
    "category": "nordico",
    "categoryLabel": "Drywall nórdico escandinavo",
    "location": "Ciudad Ojeda, Zulia",
    "specs": "Placa de yeso • Tonos claros y calidez escandinava • Iluminación funcional",
    "description": "Diseño interior en drywall de inspiración nórdica escandinava con ambientes luminosos, líneas limpias y acabado prolijo.",
    "image": "assets/nor-83.jpg"
  },
  {
    "id": "nor-84",
    "title": "Ambiente Interior Nórdico Escandinavo #84",
    "category": "nordico",
    "categoryLabel": "Drywall nórdico escandinavo",
    "location": "Ciudad Ojeda, Zulia",
    "specs": "Placa de yeso • Tonos claros y calidez escandinava • Iluminación funcional",
    "description": "Diseño interior en drywall de inspiración nórdica escandinava con ambientes luminosos, líneas limpias y acabado prolijo.",
    "image": "assets/nor-84.jpg"
  },
  {
    "id": "nor-85",
    "title": "Ambiente Interior Nórdico Escandinavo #85",
    "category": "nordico",
    "categoryLabel": "Drywall nórdico escandinavo",
    "location": "Ciudad Ojeda, Zulia",
    "specs": "Placa de yeso • Tonos claros y calidez escandinava • Iluminación funcional",
    "description": "Diseño interior en drywall de inspiración nórdica escandinava con ambientes luminosos, líneas limpias y acabado prolijo.",
    "image": "assets/nor-85.jpg"
  },
  {
    "id": "nor-86",
    "title": "Ambiente Interior Nórdico Escandinavo #86",
    "category": "nordico",
    "categoryLabel": "Drywall nórdico escandinavo",
    "location": "Ciudad Ojeda, Zulia",
    "specs": "Placa de yeso • Tonos claros y calidez escandinava • Iluminación funcional",
    "description": "Diseño interior en drywall de inspiración nórdica escandinava con ambientes luminosos, líneas limpias y acabado prolijo.",
    "image": "assets/nor-86.jpg"
  },
  {
    "id": "nor-87",
    "title": "Ambiente Interior Nórdico Escandinavo #87",
    "category": "nordico",
    "categoryLabel": "Drywall nórdico escandinavo",
    "location": "Ciudad Ojeda, Zulia",
    "specs": "Placa de yeso • Tonos claros y calidez escandinava • Iluminación funcional",
    "description": "Diseño interior en drywall de inspiración nórdica escandinava con ambientes luminosos, líneas limpias y acabado prolijo.",
    "image": "assets/nor-87.jpg"
  },
  {
    "id": "nor-88",
    "title": "Ambiente Interior Nórdico Escandinavo #88",
    "category": "nordico",
    "categoryLabel": "Drywall nórdico escandinavo",
    "location": "Ciudad Ojeda, Zulia",
    "specs": "Placa de yeso • Tonos claros y calidez escandinava • Iluminación funcional",
    "description": "Diseño interior en drywall de inspiración nórdica escandinava con ambientes luminosos, líneas limpias y acabado prolijo.",
    "image": "assets/nor-88.jpg"
  },
  {
    "id": "nor-89",
    "title": "Ambiente Interior Nórdico Escandinavo #89",
    "category": "nordico",
    "categoryLabel": "Drywall nórdico escandinavo",
    "location": "Ciudad Ojeda, Zulia",
    "specs": "Placa de yeso • Tonos claros y calidez escandinava • Iluminación funcional",
    "description": "Diseño interior en drywall de inspiración nórdica escandinava con ambientes luminosos, líneas limpias y acabado prolijo.",
    "image": "assets/nor-89.jpg"
  },
  {
    "id": "nor-90",
    "title": "Ambiente Interior Nórdico Escandinavo #90",
    "category": "nordico",
    "categoryLabel": "Drywall nórdico escandinavo",
    "location": "Ciudad Ojeda, Zulia",
    "specs": "Placa de yeso • Tonos claros y calidez escandinava • Iluminación funcional",
    "description": "Diseño interior en drywall de inspiración nórdica escandinava con ambientes luminosos, líneas limpias y acabado prolijo.",
    "image": "assets/nor-90.jpg"
  },
  {
    "id": "nor-91",
    "title": "Ambiente Interior Nórdico Escandinavo #91",
    "category": "nordico",
    "categoryLabel": "Drywall nórdico escandinavo",
    "location": "Ciudad Ojeda, Zulia",
    "specs": "Placa de yeso • Tonos claros y calidez escandinava • Iluminación funcional",
    "description": "Diseño interior en drywall de inspiración nórdica escandinava con ambientes luminosos, líneas limpias y acabado prolijo.",
    "image": "assets/nor-91.jpg"
  },
  {
    "id": "nor-92",
    "title": "Ambiente Interior Nórdico Escandinavo #92",
    "category": "nordico",
    "categoryLabel": "Drywall nórdico escandinavo",
    "location": "Ciudad Ojeda, Zulia",
    "specs": "Placa de yeso • Tonos claros y calidez escandinava • Iluminación funcional",
    "description": "Diseño interior en drywall de inspiración nórdica escandinava con ambientes luminosos, líneas limpias y acabado prolijo.",
    "image": "assets/nor-92.jpg"
  },
  {
    "id": "nor-93",
    "title": "Ambiente Interior Nórdico Escandinavo #93",
    "category": "nordico",
    "categoryLabel": "Drywall nórdico escandinavo",
    "location": "Ciudad Ojeda, Zulia",
    "specs": "Placa de yeso • Tonos claros y calidez escandinava • Iluminación funcional",
    "description": "Diseño interior en drywall de inspiración nórdica escandinava con ambientes luminosos, líneas limpias y acabado prolijo.",
    "image": "assets/nor-93.jpg"
  },
  {
    "id": "nor-94",
    "title": "Ambiente Interior Nórdico Escandinavo #94",
    "category": "nordico",
    "categoryLabel": "Drywall nórdico escandinavo",
    "location": "Ciudad Ojeda, Zulia",
    "specs": "Placa de yeso • Tonos claros y calidez escandinava • Iluminación funcional",
    "description": "Diseño interior en drywall de inspiración nórdica escandinava con ambientes luminosos, líneas limpias y acabado prolijo.",
    "image": "assets/nor-94.jpg"
  },
  {
    "id": "nor-95",
    "title": "Ambiente Interior Nórdico Escandinavo #95",
    "category": "nordico",
    "categoryLabel": "Drywall nórdico escandinavo",
    "location": "Ciudad Ojeda, Zulia",
    "specs": "Placa de yeso • Tonos claros y calidez escandinava • Iluminación funcional",
    "description": "Diseño interior en drywall de inspiración nórdica escandinava con ambientes luminosos, líneas limpias y acabado prolijo.",
    "image": "assets/nor-95.jpg"
  },
  {
    "id": "nor-96",
    "title": "Ambiente Interior Nórdico Escandinavo #96",
    "category": "nordico",
    "categoryLabel": "Drywall nórdico escandinavo",
    "location": "Ciudad Ojeda, Zulia",
    "specs": "Placa de yeso • Tonos claros y calidez escandinava • Iluminación funcional",
    "description": "Diseño interior en drywall de inspiración nórdica escandinava con ambientes luminosos, líneas limpias y acabado prolijo.",
    "image": "assets/nor-96.jpg"
  },
  {
    "id": "nor-97",
    "title": "Ambiente Interior Nórdico Escandinavo #97",
    "category": "nordico",
    "categoryLabel": "Drywall nórdico escandinavo",
    "location": "Ciudad Ojeda, Zulia",
    "specs": "Placa de yeso • Tonos claros y calidez escandinava • Iluminación funcional",
    "description": "Diseño interior en drywall de inspiración nórdica escandinava con ambientes luminosos, líneas limpias y acabado prolijo.",
    "image": "assets/nor-97.jpg"
  },
  {
    "id": "nor-98",
    "title": "Ambiente Interior Nórdico Escandinavo #98",
    "category": "nordico",
    "categoryLabel": "Drywall nórdico escandinavo",
    "location": "Ciudad Ojeda, Zulia",
    "specs": "Placa de yeso • Tonos claros y calidez escandinava • Iluminación funcional",
    "description": "Diseño interior en drywall de inspiración nórdica escandinava con ambientes luminosos, líneas limpias y acabado prolijo.",
    "image": "assets/nor-98.jpg"
  },
  {
    "id": "nor-99",
    "title": "Ambiente Interior Nórdico Escandinavo #99",
    "category": "nordico",
    "categoryLabel": "Drywall nórdico escandinavo",
    "location": "Ciudad Ojeda, Zulia",
    "specs": "Placa de yeso • Tonos claros y calidez escandinava • Iluminación funcional",
    "description": "Diseño interior en drywall de inspiración nórdica escandinava con ambientes luminosos, líneas limpias y acabado prolijo.",
    "image": "assets/nor-99.jpg"
  },
  {
    "id": "nor-100",
    "title": "Ambiente Interior Nórdico Escandinavo#100",
    "category": "nordico",
    "categoryLabel": "Drywall nórdico escandinavo",
    "location": "Ciudad Ojeda, Zulia",
    "specs": "Placa de yeso • Tonos claros y calidez escandinava • Iluminación funcional",
    "description": "Diseño interior en drywall de inspiración nórdica escandinava con ambientes luminosos, líneas limpias y acabado prolijo.",
    "image": "assets/nor-100.jpg"
  },
  {
    "id": "nor-1",
    "title": "Ambiente Interior Nórdico Escandinavo #1",
    "category": "nordico",
    "categoryLabel": "Drywall nórdico escandinavo",
    "location": "Ciudad Ojeda, Zulia",
    "specs": "Placa de yeso • Tonos claros y calidez escandinava • Iluminación funcional",
    "description": "Diseño interior en drywall de inspiración nórdica escandinava con ambientes luminosos, líneas limpias y acabado prolijo.",
    "image": "assets/nor-1.jpg"
  },
  {
    "id": "nor-2",
    "title": "Ambiente Interior Nórdico Escandinavo #2",
    "category": "nordico",
    "categoryLabel": "Drywall nórdico escandinavo",
    "location": "Ciudad Ojeda, Zulia",
    "specs": "Placa de yeso • Tonos claros y calidez escandinava • Iluminación funcional",
    "description": "Diseño interior en drywall de inspiración nórdica escandinava con ambientes luminosos, líneas limpias y acabado prolijo.",
    "image": "assets/nor-2.jpg"
  },
  {
    "id": "nor-3",
    "title": "Ambiente Interior Nórdico Escandinavo #3",
    "category": "nordico",
    "categoryLabel": "Drywall nórdico escandinavo",
    "location": "Ciudad Ojeda, Zulia",
    "specs": "Placa de yeso • Tonos claros y calidez escandinava • Iluminación funcional",
    "description": "Diseño interior en drywall de inspiración nórdica escandinava con ambientes luminosos, líneas limpias y acabado prolijo.",
    "image": "assets/nor-3.jpg"
  },
  {
    "id": "nor-4",
    "title": "Ambiente Interior Nórdico Escandinavo #4",
    "category": "nordico",
    "categoryLabel": "Drywall nórdico escandinavo",
    "location": "Ciudad Ojeda, Zulia",
    "specs": "Placa de yeso • Tonos claros y calidez escandinava • Iluminación funcional",
    "description": "Diseño interior en drywall de inspiración nórdica escandinava con ambientes luminosos, líneas limpias y acabado prolijo.",
    "image": "assets/nor-4.jpg"
  },
  {
    "id": "nor-5",
    "title": "Ambiente Interior Nórdico Escandinavo #5",
    "category": "nordico",
    "categoryLabel": "Drywall nórdico escandinavo",
    "location": "Ciudad Ojeda, Zulia",
    "specs": "Placa de yeso • Tonos claros y calidez escandinava • Iluminación funcional",
    "description": "Diseño interior en drywall de inspiración nórdica escandinava con ambientes luminosos, líneas limpias y acabado prolijo.",
    "image": "assets/nor-5.jpg"
  },
  {
    "id": "nor-6",
    "title": "Ambiente Interior Nórdico Escandinavo #6",
    "category": "nordico",
    "categoryLabel": "Drywall nórdico escandinavo",
    "location": "Ciudad Ojeda, Zulia",
    "specs": "Placa de yeso • Tonos claros y calidez escandinava • Iluminación funcional",
    "description": "Diseño interior en drywall de inspiración nórdica escandinava con ambientes luminosos, líneas limpias y acabado prolijo.",
    "image": "assets/nor-6.jpg"
  },
  {
    "id": "nor-7",
    "title": "Ambiente Interior Nórdico Escandinavo #7",
    "category": "nordico",
    "categoryLabel": "Drywall nórdico escandinavo",
    "location": "Ciudad Ojeda, Zulia",
    "specs": "Placa de yeso • Tonos claros y calidez escandinava • Iluminación funcional",
    "description": "Diseño interior en drywall de inspiración nórdica escandinava con ambientes luminosos, líneas limpias y acabado prolijo.",
    "image": "assets/nor-7.jpg"
  },
  {
    "id": "nor-8",
    "title": "Ambiente Interior Nórdico Escandinavo #8",
    "category": "nordico",
    "categoryLabel": "Drywall nórdico escandinavo",
    "location": "Ciudad Ojeda, Zulia",
    "specs": "Placa de yeso • Tonos claros y calidez escandinava • Iluminación funcional",
    "description": "Diseño interior en drywall de inspiración nórdica escandinava con ambientes luminosos, líneas limpias y acabado prolijo.",
    "image": "assets/nor-8.jpg"
  },
  {
    "id": "nor-9",
    "title": "Ambiente Interior Nórdico Escandinavo #9",
    "category": "nordico",
    "categoryLabel": "Drywall nórdico escandinavo",
    "location": "Ciudad Ojeda, Zulia",
    "specs": "Placa de yeso • Tonos claros y calidez escandinava • Iluminación funcional",
    "description": "Diseño interior en drywall de inspiración nórdica escandinava con ambientes luminosos, líneas limpias y acabado prolijo.",
    "image": "assets/nor-9.jpg"
  },
  {
    "id": "nor-10",
    "title": "Ambiente Interior Nórdico Escandinavo #10",
    "category": "nordico",
    "categoryLabel": "Drywall nórdico escandinavo",
    "location": "Ciudad Ojeda, Zulia",
    "specs": "Placa de yeso • Tonos claros y calidez escandinava • Iluminación funcional",
    "description": "Diseño interior en drywall de inspiración nórdica escandinava con ambientes luminosos, líneas limpias y acabado prolijo.",
    "image": "assets/nor-10.jpg"
  },
  {
    "id": "nor-11",
    "title": "Ambiente Interior Nórdico Escandinavo #11",
    "category": "nordico",
    "categoryLabel": "Drywall nórdico escandinavo",
    "location": "Ciudad Ojeda, Zulia",
    "specs": "Placa de yeso • Tonos claros y calidez escandinava • Iluminación funcional",
    "description": "Diseño interior en drywall de inspiración nórdica escandinava con ambientes luminosos, líneas limpias y acabado prolijo.",
    "image": "assets/nor-11.jpg"
  },
  {
    "id": "nor-12",
    "title": "Ambiente Interior Nórdico Escandinavo #12",
    "category": "nordico",
    "categoryLabel": "Drywall nórdico escandinavo",
    "location": "Ciudad Ojeda, Zulia",
    "specs": "Placa de yeso • Tonos claros y calidez escandinava • Iluminación funcional",
    "description": "Diseño interior en drywall de inspiración nórdica escandinava con ambientes luminosos, líneas limpias y acabado prolijo.",
    "image": "assets/nor-12.jpg"
  },
  {
    "id": "nor-13",
    "title": "Ambiente Interior Nórdico Escandinavo #13",
    "category": "nordico",
    "categoryLabel": "Drywall nórdico escandinavo",
    "location": "Ciudad Ojeda, Zulia",
    "specs": "Placa de yeso • Tonos claros y calidez escandinava • Iluminación funcional",
    "description": "Diseño interior en drywall de inspiración nórdica escandinava con ambientes luminosos, líneas limpias y acabado prolijo.",
    "image": "assets/nor-13.jpg"
  },
  {
    "id": "nor-14",
    "title": "Ambiente Interior Nórdico Escandinavo #14",
    "category": "nordico",
    "categoryLabel": "Drywall nórdico escandinavo",
    "location": "Ciudad Ojeda, Zulia",
    "specs": "Placa de yeso • Tonos claros y calidez escandinava • Iluminación funcional",
    "description": "Diseño interior en drywall de inspiración nórdica escandinava con ambientes luminosos, líneas limpias y acabado prolijo.",
    "image": "assets/nor-14.jpg"
  },
  {
    "id": "nor-15",
    "title": "Ambiente Interior Nórdico Escandinavo #15",
    "category": "nordico",
    "categoryLabel": "Drywall nórdico escandinavo",
    "location": "Ciudad Ojeda, Zulia",
    "specs": "Placa de yeso • Tonos claros y calidez escandinava • Iluminación funcional",
    "description": "Diseño interior en drywall de inspiración nórdica escandinava con ambientes luminosos, líneas limpias y acabado prolijo.",
    "image": "assets/nor-15.jpg"
  },
  {
    "id": "nor-16",
    "title": "Ambiente Interior Nórdico Escandinavo #16",
    "category": "nordico",
    "categoryLabel": "Drywall nórdico escandinavo",
    "location": "Ciudad Ojeda, Zulia",
    "specs": "Placa de yeso • Tonos claros y calidez escandinava • Iluminación funcional",
    "description": "Diseño interior en drywall de inspiración nórdica escandinava con ambientes luminosos, líneas limpias y acabado prolijo.",
    "image": "assets/nor-16.jpg"
  },
  {
    "id": "nor-17",
    "title": "Ambiente Interior Nórdico Escandinavo #17",
    "category": "nordico",
    "categoryLabel": "Drywall nórdico escandinavo",
    "location": "Ciudad Ojeda, Zulia",
    "specs": "Placa de yeso • Tonos claros y calidez escandinava • Iluminación funcional",
    "description": "Diseño interior en drywall de inspiración nórdica escandinava con ambientes luminosos, líneas limpias y acabado prolijo.",
    "image": "assets/nor-17.jpg"
  },
  {
    "id": "nor-18",
    "title": "Ambiente Interior Nórdico Escandinavo #18",
    "category": "nordico",
    "categoryLabel": "Drywall nórdico escandinavo",
    "location": "Ciudad Ojeda, Zulia",
    "specs": "Placa de yeso • Tonos claros y calidez escandinava • Iluminación funcional",
    "description": "Diseño interior en drywall de inspiración nórdica escandinava con ambientes luminosos, líneas limpias y acabado prolijo.",
    "image": "assets/nor-18.jpg"
  },
  {
    "id": "nor-19",
    "title": "Ambiente Interior Nórdico Escandinavo #19",
    "category": "nordico",
    "categoryLabel": "Drywall nórdico escandinavo",
    "location": "Ciudad Ojeda, Zulia",
    "specs": "Placa de yeso • Tonos claros y calidez escandinava • Iluminación funcional",
    "description": "Diseño interior en drywall de inspiración nórdica escandinava con ambientes luminosos, líneas limpias y acabado prolijo.",
    "image": "assets/nor-19.jpg"
  },
  {
    "id": "nor-20",
    "title": "Ambiente Interior Nórdico Escandinavo #20",
    "category": "nordico",
    "categoryLabel": "Drywall nórdico escandinavo",
    "location": "Ciudad Ojeda, Zulia",
    "specs": "Placa de yeso • Tonos claros y calidez escandinava • Iluminación funcional",
    "description": "Diseño interior en drywall de inspiración nórdica escandinava con ambientes luminosos, líneas limpias y acabado prolijo.",
    "image": "assets/nor-20.jpg"
  },
  {
    "id": "nor-21",
    "title": "Ambiente Interior Nórdico Escandinavo #21",
    "category": "nordico",
    "categoryLabel": "Drywall nórdico escandinavo",
    "location": "Ciudad Ojeda, Zulia",
    "specs": "Placa de yeso • Tonos claros y calidez escandinava • Iluminación funcional",
    "description": "Diseño interior en drywall de inspiración nórdica escandinava con ambientes luminosos, líneas limpias y acabado prolijo.",
    "image": "assets/nor-21.jpg"
  },
  {
    "id": "nor-22",
    "title": "Ambiente Interior Nórdico Escandinavo #22",
    "category": "nordico",
    "categoryLabel": "Drywall nórdico escandinavo",
    "location": "Ciudad Ojeda, Zulia",
    "specs": "Placa de yeso • Tonos claros y calidez escandinava • Iluminación funcional",
    "description": "Diseño interior en drywall de inspiración nórdica escandinava con ambientes luminosos, líneas limpias y acabado prolijo.",
    "image": "assets/nor-22.jpg"
  },
  {
    "id": "nor-23",
    "title": "Ambiente Interior Nórdico Escandinavo #23",
    "category": "nordico",
    "categoryLabel": "Drywall nórdico escandinavo",
    "location": "Ciudad Ojeda, Zulia",
    "specs": "Placa de yeso • Tonos claros y calidez escandinava • Iluminación funcional",
    "description": "Diseño interior en drywall de inspiración nórdica escandinava con ambientes luminosos, líneas limpias y acabado prolijo.",
    "image": "assets/nor-23.jpg"
  },
  {
    "id": "nor-24",
    "title": "Ambiente Interior Nórdico Escandinavo #24",
    "category": "nordico",
    "categoryLabel": "Drywall nórdico escandinavo",
    "location": "Ciudad Ojeda, Zulia",
    "specs": "Placa de yeso • Tonos claros y calidez escandinava • Iluminación funcional",
    "description": "Diseño interior en drywall de inspiración nórdica escandinava con ambientes luminosos, líneas limpias y acabado prolijo.",
    "image": "assets/nor-24.jpg"
  },
  {
    "id": "nor-25",
    "title": "Ambiente Interior Nórdico Escandinavo #25",
    "category": "nordico",
    "categoryLabel": "Drywall nórdico escandinavo",
    "location": "Ciudad Ojeda, Zulia",
    "specs": "Placa de yeso • Tonos claros y calidez escandinava • Iluminación funcional",
    "description": "Diseño interior en drywall de inspiración nórdica escandinava con ambientes luminosos, líneas limpias y acabado prolijo.",
    "image": "assets/nor-25.jpg"
  },
  {
    "id": "nor-26",
    "title": "Ambiente Interior Nórdico Escandinavo #26",
    "category": "nordico",
    "categoryLabel": "Drywall nórdico escandinavo",
    "location": "Ciudad Ojeda, Zulia",
    "specs": "Placa de yeso • Tonos claros y calidez escandinava • Iluminación funcional",
    "description": "Diseño interior en drywall de inspiración nórdica escandinava con ambientes luminosos, líneas limpias y acabado prolijo.",
    "image": "assets/nor-26.jpg"
  },
  {
    "id": "nor-27",
    "title": "Ambiente Interior Nórdico Escandinavo #27",
    "category": "nordico",
    "categoryLabel": "Drywall nórdico escandinavo",
    "location": "Ciudad Ojeda, Zulia",
    "specs": "Placa de yeso • Tonos claros y calidez escandinava • Iluminación funcional",
    "description": "Diseño interior en drywall de inspiración nórdica escandinava con ambientes luminosos, líneas limpias y acabado prolijo.",
    "image": "assets/nor-27.jpg"
  },
  {
    "id": "nor-28",
    "title": "Ambiente Interior Nórdico Escandinavo #28",
    "category": "nordico",
    "categoryLabel": "Drywall nórdico escandinavo",
    "location": "Ciudad Ojeda, Zulia",
    "specs": "Placa de yeso • Tonos claros y calidez escandinava • Iluminación funcional",
    "description": "Diseño interior en drywall de inspiración nórdica escandinava con ambientes luminosos, líneas limpias y acabado prolijo.",
    "image": "assets/nor-28.jpg"
  },
  {
    "id": "nor-29",
    "title": "Ambiente Interior Nórdico Escandinavo #29",
    "category": "nordico",
    "categoryLabel": "Drywall nórdico escandinavo",
    "location": "Ciudad Ojeda, Zulia",
    "specs": "Placa de yeso • Tonos claros y calidez escandinava • Iluminación funcional",
    "description": "Diseño interior en drywall de inspiración nórdica escandinava con ambientes luminosos, líneas limpias y acabado prolijo.",
    "image": "assets/nor-29.jpg"
  },
  {
    "id": "nor-30",
    "title": "Ambiente Interior Nórdico Escandinavo #30",
    "category": "nordico",
    "categoryLabel": "Drywall nórdico escandinavo",
    "location": "Ciudad Ojeda, Zulia",
    "specs": "Placa de yeso • Tonos claros y calidez escandinava • Iluminación funcional",
    "description": "Diseño interior en drywall de inspiración nórdica escandinava con ambientes luminosos, líneas limpias y acabado prolijo.",
    "image": "assets/nor-30.jpg"
  },
  {
    "id": "nor-31",
    "title": "Ambiente Interior Nórdico Escandinavo #31",
    "category": "nordico",
    "categoryLabel": "Drywall nórdico escandinavo",
    "location": "Ciudad Ojeda, Zulia",
    "specs": "Placa de yeso • Tonos claros y calidez escandinava • Iluminación funcional",
    "description": "Diseño interior en drywall de inspiración nórdica escandinava con ambientes luminosos, líneas limpias y acabado prolijo.",
    "image": "assets/nor-31.jpg"
  },
  {
    "id": "nor-32",
    "title": "Ambiente Interior Nórdico Escandinavo #32",
    "category": "nordico",
    "categoryLabel": "Drywall nórdico escandinavo",
    "location": "Ciudad Ojeda, Zulia",
    "specs": "Placa de yeso • Tonos claros y calidez escandinava • Iluminación funcional",
    "description": "Diseño interior en drywall de inspiración nórdica escandinava con ambientes luminosos, líneas limpias y acabado prolijo.",
    "image": "assets/nor-32.jpg"
  },
  {
    "id": "nor-33",
    "title": "Ambiente Interior Nórdico Escandinavo #33",
    "category": "nordico",
    "categoryLabel": "Drywall nórdico escandinavo",
    "location": "Ciudad Ojeda, Zulia",
    "specs": "Placa de yeso • Tonos claros y calidez escandinava • Iluminación funcional",
    "description": "Diseño interior en drywall de inspiración nórdica escandinava con ambientes luminosos, líneas limpias y acabado prolijo.",
    "image": "assets/nor-33.jpg"
  },
  {
    "id": "nor-34",
    "title": "Ambiente Interior Nórdico Escandinavo #34",
    "category": "nordico",
    "categoryLabel": "Drywall nórdico escandinavo",
    "location": "Ciudad Ojeda, Zulia",
    "specs": "Placa de yeso • Tonos claros y calidez escandinava • Iluminación funcional",
    "description": "Diseño interior en drywall de inspiración nórdica escandinava con ambientes luminosos, líneas limpias y acabado prolijo.",
    "image": "assets/nor-34.jpg"
  },
  {
    "id": "nor-35",
    "title": "Ambiente Interior Nórdico Escandinavo #35",
    "category": "nordico",
    "categoryLabel": "Drywall nórdico escandinavo",
    "location": "Ciudad Ojeda, Zulia",
    "specs": "Placa de yeso • Tonos claros y calidez escandinava • Iluminación funcional",
    "description": "Diseño interior en drywall de inspiración nórdica escandinava con ambientes luminosos, líneas limpias y acabado prolijo.",
    "image": "assets/nor-35.jpg"
  },
  {
    "id": "nor-36",
    "title": "Ambiente Interior Nórdico Escandinavo #36",
    "category": "nordico",
    "categoryLabel": "Drywall nórdico escandinavo",
    "location": "Ciudad Ojeda, Zulia",
    "specs": "Placa de yeso • Tonos claros y calidez escandinava • Iluminación funcional",
    "description": "Diseño interior en drywall de inspiración nórdica escandinava con ambientes luminosos, líneas limpias y acabado prolijo.",
    "image": "assets/nor-36.jpg"
  },
  {
    "id": "nor-37",
    "title": "Ambiente Interior Nórdico Escandinavo #37",
    "category": "nordico",
    "categoryLabel": "Drywall nórdico escandinavo",
    "location": "Ciudad Ojeda, Zulia",
    "specs": "Placa de yeso • Tonos claros y calidez escandinava • Iluminación funcional",
    "description": "Diseño interior en drywall de inspiración nórdica escandinava con ambientes luminosos, líneas limpias y acabado prolijo.",
    "image": "assets/nor-37.jpg"
  },
  {
    "id": "nor-38",
    "title": "Ambiente Interior Nórdico Escandinavo #38",
    "category": "nordico",
    "categoryLabel": "Drywall nórdico escandinavo",
    "location": "Ciudad Ojeda, Zulia",
    "specs": "Placa de yeso • Tonos claros y calidez escandinava • Iluminación funcional",
    "description": "Diseño interior en drywall de inspiración nórdica escandinava con ambientes luminosos, líneas limpias y acabado prolijo.",
    "image": "assets/nor-38.jpg"
  },
  {
    "id": "nor-39",
    "title": "Ambiente Interior Nórdico Escandinavo #39",
    "category": "nordico",
    "categoryLabel": "Drywall nórdico escandinavo",
    "location": "Ciudad Ojeda, Zulia",
    "specs": "Placa de yeso • Tonos claros y calidez escandinava • Iluminación funcional",
    "description": "Diseño interior en drywall de inspiración nórdica escandinava con ambientes luminosos, líneas limpias y acabado prolijo.",
    "image": "assets/nor-39.jpg"
  },
  {
    "id": "nor-40",
    "title": "Ambiente Interior Nórdico Escandinavo #40",
    "category": "nordico",
    "categoryLabel": "Drywall nórdico escandinavo",
    "location": "Ciudad Ojeda, Zulia",
    "specs": "Placa de yeso • Tonos claros y calidez escandinava • Iluminación funcional",
    "description": "Diseño interior en drywall de inspiración nórdica escandinava con ambientes luminosos, líneas limpias y acabado prolijo.",
    "image": "assets/nor-40.jpg"
  },
  {
    "id": "nor-41",
    "title": "Ambiente Interior Nórdico Escandinavo #41",
    "category": "nordico",
    "categoryLabel": "Drywall nórdico escandinavo",
    "location": "Ciudad Ojeda, Zulia",
    "specs": "Placa de yeso • Tonos claros y calidez escandinava • Iluminación funcional",
    "description": "Diseño interior en drywall de inspiración nórdica escandinava con ambientes luminosos, líneas limpias y acabado prolijo.",
    "image": "assets/nor-41.jpg"
  },
  {
    "id": "nor-42",
    "title": "Ambiente Interior Nórdico Escandinavo #42",
    "category": "nordico",
    "categoryLabel": "Drywall nórdico escandinavo",
    "location": "Ciudad Ojeda, Zulia",
    "specs": "Placa de yeso • Tonos claros y calidez escandinava • Iluminación funcional",
    "description": "Diseño interior en drywall de inspiración nórdica escandinava con ambientes luminosos, líneas limpias y acabado prolijo.",
    "image": "assets/nor-42.jpg"
  },
  {
    "id": "nor-43",
    "title": "Ambiente Interior Nórdico Escandinavo #43",
    "category": "nordico",
    "categoryLabel": "Drywall nórdico escandinavo",
    "location": "Ciudad Ojeda, Zulia",
    "specs": "Placa de yeso • Tonos claros y calidez escandinava • Iluminación funcional",
    "description": "Diseño interior en drywall de inspiración nórdica escandinava con ambientes luminosos, líneas limpias y acabado prolijo.",
    "image": "assets/nor-43.jpg"
  },
  {
    "id": "nor-44",
    "title": "Ambiente Interior Nórdico Escandinavo #44",
    "category": "nordico",
    "categoryLabel": "Drywall nórdico escandinavo",
    "location": "Ciudad Ojeda, Zulia",
    "specs": "Placa de yeso • Tonos claros y calidez escandinava • Iluminación funcional",
    "description": "Diseño interior en drywall de inspiración nórdica escandinava con ambientes luminosos, líneas limpias y acabado prolijo.",
    "image": "assets/nor-44.jpg"
  },
  {
    "id": "nor-45",
    "title": "Ambiente Interior Nórdico Escandinavo #45",
    "category": "nordico",
    "categoryLabel": "Drywall nórdico escandinavo",
    "location": "Ciudad Ojeda, Zulia",
    "specs": "Placa de yeso • Tonos claros y calidez escandinava • Iluminación funcional",
    "description": "Diseño interior en drywall de inspiración nórdica escandinava con ambientes luminosos, líneas limpias y acabado prolijo.",
    "image": "assets/nor-45.jpg"
  },
  {
    "id": "nor-46",
    "title": "Ambiente Interior Nórdico Escandinavo #46",
    "category": "nordico",
    "categoryLabel": "Drywall nórdico escandinavo",
    "location": "Ciudad Ojeda, Zulia",
    "specs": "Placa de yeso • Tonos claros y calidez escandinava • Iluminación funcional",
    "description": "Diseño interior en drywall de inspiración nórdica escandinava con ambientes luminosos, líneas limpias y acabado prolijo.",
    "image": "assets/nor-46.jpg"
  },
  {
    "id": "nor-47",
    "title": "Ambiente Interior Nórdico Escandinavo #47",
    "category": "nordico",
    "categoryLabel": "Drywall nórdico escandinavo",
    "location": "Ciudad Ojeda, Zulia",
    "specs": "Placa de yeso • Tonos claros y calidez escandinava • Iluminación funcional",
    "description": "Diseño interior en drywall de inspiración nórdica escandinava con ambientes luminosos, líneas limpias y acabado prolijo.",
    "image": "assets/nor-47.jpg"
  },
  {
    "id": "nor-48",
    "title": "Ambiente Interior Nórdico Escandinavo #48",
    "category": "nordico",
    "categoryLabel": "Drywall nórdico escandinavo",
    "location": "Ciudad Ojeda, Zulia",
    "specs": "Placa de yeso • Tonos claros y calidez escandinava • Iluminación funcional",
    "description": "Diseño interior en drywall de inspiración nórdica escandinava con ambientes luminosos, líneas limpias y acabado prolijo.",
    "image": "assets/nor-48.jpg"
  },
  
];

const DEFAULT_VIDEOS = [
  {
    "id": "7704104538881412372",
    "title": "CorpYesca — 40 Años de Experiencia en Drywall y Yeso",
    "url": "https://www.tiktok.com/@corpyesca/video/7704104538881412372?is_from_webapp=1&sender_device=pc"
  },
  {
    "id": "7701140580994125077",
    "title": "Evidencia de Trabajo Realizado en Ciudad Ojeda",
    "url": "https://www.tiktok.com/@corpyesca/video/7701140580994125077?is_from_webapp=1&sender_device=pc"
  },
  {
    "id": "7704107385354292486",
    "title": "Detalles y Acabados Profesionales CorpYesca",
    "url": "https://www.tiktok.com/@corpyesca/video/7704107385354292486?is_from_webapp=1&sender_device=pc"
  }
];

function escapeHtml(str) {
  return String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function sanitizeImageSrc(src) {
  const value = String(src ?? "").trim();
  if (!value) return "";
  if (
    value.startsWith("data:image/png;base64,") ||
    value.startsWith("data:image/jpeg;base64,") ||
    value.startsWith("data:image/jpg;base64,") ||
    value.startsWith("data:image/webp;base64,") ||
    value.startsWith("data:image/gif;base64,") ||
    value.startsWith("https://") ||
    value.startsWith("http://") ||
    value.startsWith("assets/") ||
    value.startsWith("./assets/")
  ) {
    return value;
  }
  return "";
}

function isAdminModeEnabled() {
  return window.location.hash === ADMIN_HASH || sessionStorage.getItem("cy_admin_unlocked") === "1";
}

function syncAdminModeUI() {
  if (window.location.hash === ADMIN_HASH) {
    sessionStorage.setItem("cy_admin_unlocked", "1");
  }
  const enabled = isAdminModeEnabled();
  document.body.classList.toggle("cy-admin-mode", enabled);
  const openBtn = document.getElementById("openAdminBtn");
  if (openBtn) {
    openBtn.style.display = enabled ? "" : "none";
  }
}

window.addEventListener("hashchange", syncAdminModeUI);

function loadStoredList(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    if (raw === null) return [...fallback];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : [...fallback];
  } catch (_) {
    return [...fallback];
  }
}

function saveStoredList(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch (_) {
    alert("Se alcanzó el límite de almacenamiento local del navegador. Sube lotes más pequeños o coloca las fotos en assets/.");
    return false;
  }
}

let projects = loadStoredList(STORAGE_PROJECTS_KEY, DEFAULT_PROJECTS);
let videos = loadStoredList(STORAGE_VIDEOS_KEY, DEFAULT_VIDEOS);
let currentFilter = "todos";
let visibleLimit = 24;
const PAGE_STEP = 24;

function extractHighlightTags(proj) {
  const text = `${proj.title || ""} ${proj.specs || ""} ${proj.description || ""}`.toLowerCase();
  const tags = [];
  if (text.includes("led") || text.includes("spot") || text.includes("iluminación") || text.includes("foseado")) {
    tags.push("Iluminación");
  }
  if (text.includes("placa verde") || text.includes("humedad")) {
    tags.push("Antihumedad");
  }
  if (text.includes("metálic") || text.includes("parrilla") || text.includes("entramado") || text.includes("perfiler")) {
    tags.push("Estructura metálica");
  }
  if (text.includes("nicho") || text.includes("hornacina")) {
    tags.push("Nichos");
  }
  if (text.includes("masilla") || text.includes("cinta") || text.includes("acabado") || text.includes("pintura")) {
    tags.push("Acabado en yeso");
  }
  return tags.slice(0, 2);
}

function injectCatalogEnhancements() {
  if (document.getElementById("cy-catalog-pro-styles")) return;
  const style = document.createElement("style");
  style.id = "cy-catalog-pro-styles";
  style.textContent = `
    .cy-toolbar {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 0.75rem;
      margin: 0.75rem 0 1.25rem;
    }
    .cy-search-wrap {
      position: relative;
      flex: 1 1 260px;
      max-width: 420px;
    }
    .cy-search-input {
      width: 100%;
      padding: 0.65rem 0.95rem;
      border-radius: 10px;
      border: 1px solid rgba(255, 255, 255, 0.14);
      background: rgba(15, 23, 42, 0.75);
      color: #f8fafc;
      font-size: 0.92rem;
      outline: none;
      transition: border-color 0.2s ease, box-shadow 0.2s ease;
    }
    .cy-search-input:focus {
      border-color: #d4af37;
      box-shadow: 0 0 0 3px rgba(212, 175, 55, 0.15);
    }
    .cy-toolbar-right {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 0.65rem;
    }
    .cy-results-meta {
      font-size: 0.88rem;
      color: var(--text-muted, #94a3b8);
    }
    .cy-tiktok-jump {
      font-size: 0.84rem;
      color: #facc15;
      text-decoration: none;
      padding: 0.35rem 0.65rem;
      border-radius: 8px;
      border: 1px solid rgba(250, 204, 21, 0.28);
      background: rgba(250, 204, 21, 0.08);
    }
    .cy-tiktok-jump:hover {
      background: rgba(250, 204, 21, 0.16);
    }
    .cy-tags-row {
      display: flex;
      flex-wrap: wrap;
      gap: 0.35rem;
      margin-bottom: 0.55rem;
    }
    .cy-mini-tag {
      font-size: 0.73rem;
      padding: 0.18rem 0.5rem;
      border-radius: 999px;
      background: rgba(212, 175, 55, 0.12);
      border: 1px solid rgba(212, 175, 55, 0.25);
      color: #fDE68A;
    }
    .project-thumb {
      aspect-ratio: 4 / 3;
      height: auto !important;
      min-height: 210px;
      background: #0f172a;
      overflow: hidden;
    }
    .project-thumb img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      transition: transform 0.35s ease;
    }
    .project-card:hover .project-thumb img {
      transform: scale(1.04);
    }
    .project-card {
      display: flex;
      flex-direction: column;
    }
    .project-body {
      display: flex;
      flex-direction: column;
      flex: 1;
    }
    .project-body h3 {
      display: -webkit-box;
      -webkit-line-clamp: 2;
      -webkit-box-orient: vertical;
      overflow: hidden;
    }
    .project-body p {
      display: -webkit-box;
      -webkit-line-clamp: 2;
      -webkit-box-orient: vertical;
      overflow: hidden;
    }
    .project-actions {
      margin-top: auto;
      padding-top: 0.5rem;
    }
    .thumb-placeholder {
      width: 100%;
      height: 100%;
      min-height: 210px;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 0.35rem;
      background: linear-gradient(135deg, #111827, #1e293b);
      color: #cbd5e1;
      font-size: 0.85rem;
      text-align: center;
      padding: 1rem;
    }
    .cy-load-more-wrap {
      grid-column: 1 / -1;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 0.6rem;
      padding: 1.5rem 0 0.5rem;
    }
    .cy-modal-nav {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 0.5rem;
      margin-bottom: 0.85rem;
    }
    .cy-modal-cta-row {
      display: grid;
      grid-template-columns: 1fr auto;
      gap: 0.6rem;
      align-items: center;
    }
    @media (max-width: 560px) {
      .cy-modal-cta-row {
        grid-template-columns: 1fr;
      }
    }
    .cy-scroll-top-btn {
      position: fixed;
      right: 1rem;
      bottom: 1rem;
      z-index: 90;
      display: none;
      padding: 0.6rem 0.9rem;
      border-radius: 999px;
      border: 1px solid rgba(212, 175, 55, 0.45);
      background: rgba(15, 23, 42, 0.92);
      color: #f8fafc;
      font-size: 0.84rem;
      font-weight: 600;
      cursor: pointer;
      box-shadow: 0 8px 24px rgba(0, 0, 0, 0.35);
    }
    .cy-scroll-top-btn.visible {
      display: inline-flex;
      align-items: center;
      gap: 0.3rem;
    }
    body:not(.cy-admin-mode) #openAdminBtn,
    body:not(.cy-admin-mode) #emptyAddPhotoBtn,
    body:not(.cy-admin-mode) [data-open-admin],
    body:not(.cy-admin-mode) .admin-trigger,
    body:not(.cy-admin-mode) .admin-fab {
      display: none !important;
    }
  `;
  document.head.appendChild(style);
}

function ensureScrollTopButton() {
  if (document.getElementById("cyScrollTopBtn")) return;
  const btn = document.createElement("button");
  btn.type = "button";
  btn.id = "cyScrollTopBtn";
  btn.className = "cy-scroll-top-btn";
  btn.textContent = "↑ Subir";
  btn.setAttribute("aria-label", "Volver arriba en el catálogo");
  btn.addEventListener("click", () => {
    const target = document.getElementById("cyCatalogToolbar") || document.body;
    target.scrollIntoView({ behavior: "smooth", block: "start" });
  });
  document.body.appendChild(btn);

  window.addEventListener("scroll", () => {
    if (window.scrollY > 520) {
      btn.classList.add("visible");
    } else {
      btn.classList.remove("visible");
    }
  }, { passive: true });
}

function ensureCatalogToolbar() {
  const grid = document.getElementById("projectsGrid");
  if (!grid || document.getElementById("cyCatalogToolbar")) return;
  const toolbar = document.createElement("div");
  toolbar.id = "cyCatalogToolbar";
  toolbar.className = "cy-toolbar";
  const hasVideosSection = Boolean(document.getElementById("videosGrid"));
  const videoLinkHtml = hasVideosSection
    ? `<a href="#videosGrid" class="cy-tiktok-jump">Ver videos en TikTok ↓</a>`
    : `<a href="https://www.tiktok.com/@corpyesca/video/7704104538881412372?is_from_webapp=1&sender_device=pc" target="_blank" rel="noopener noreferrer" class="cy-tiktok-jump">Ver en TikTok ↗</a>`;

  toolbar.innerHTML = `
    <div class="cy-search-wrap">
      <input type="search" id="cySearchInput" class="cy-search-input" placeholder="Buscar por estilo, material, cielo raso, muro, LED..." aria-label="Buscar en el catálogo" />
    </div>
    <div class="cy-toolbar-right">
      <div id="cyResultsMeta" class="cy-results-meta"></div>
      ${videoLinkHtml}
    </div>
  `;
  grid.parentNode.insertBefore(toolbar, grid);
  const input = document.getElementById("cySearchInput");
  if (input) {
    input.addEventListener("input", () => {
      visibleLimit = PAGE_STEP;
      renderProjects();
    });
  }
}

function updateFilterCounts() {
  const counts = {
    todos: projects.length,
    minimalista: projects.filter((p) => p.category === "minimalista").length,
    industrial: projects.filter((p) => p.category === "industrial").length,
    nordico: projects.filter((p) => p.category === "nordico").length
  };
  document.querySelectorAll(".filter-btn").forEach((btn) => {
    const key = btn.dataset.filter;
    if (!btn.dataset.baseLabel) {
      btn.dataset.baseLabel = btn.textContent.trim();
    }
    if (Object.prototype.hasOwnProperty.call(counts, key)) {
      btn.textContent = `${btn.dataset.baseLabel} (${counts[key]})`;
    }
  });
}

function buildWhatsappUrl(message) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

function openAdminModal() {
  if (!isAdminModeEnabled()) return;
  const modal = document.getElementById("adminModal");
  if (!modal) return;
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
}

function closeAdminModal() {
  const modal = document.getElementById("adminModal");
  if (!modal) return;
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
}

function closeProjectModal() {
  const modal = document.getElementById("projectModal");
  if (!modal) return;
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
}

function getFilteredProjects() {
  const searchEl = document.getElementById("cySearchInput");
  const term = searchEl ? searchEl.value.trim().toLowerCase() : "";
  return projects.filter((p) => {
    const matchesCat = currentFilter === "todos" || p.category === currentFilter;
    if (!matchesCat) return false;
    if (!term) return true;
    const haystack = `${p.title} ${p.description} ${p.specs} ${p.categoryLabel} ${p.location}`.toLowerCase();
    return haystack.includes(term);
  });
}

function renderProjects() {
  injectCatalogEnhancements();
  ensureCatalogToolbar();
  ensureScrollTopButton();
  updateFilterCounts();

  const grid = document.getElementById("projectsGrid");
  const meta = document.getElementById("cyResultsMeta");
  if (!grid) return;

  const filtered = getFilteredProjects();
  const shown = filtered.slice(0, visibleLimit);

  if (meta) {
    meta.textContent = filtered.length === 0
      ? "0 obras encontradas"
      : `Mostrando ${shown.length} de ${filtered.length} obras de CorpYesca`;
  }

  if (filtered.length === 0) {
    const filterName = currentFilter === "todos"
      ? "esta búsqueda"
      : `la categoría "${CATEGORY_LABELS[currentFilter] || currentFilter}"`;
    const adminBtnHtml = isAdminModeEnabled()
      ? `<button type="button" class="btn btn-gold btn-sm" id="emptyAddPhotoBtn">+ Agregar Foto Real de Obra</button>`
      : "";
    grid.innerHTML = `
      <div class="empty-portfolio">
        <h3>Sin coincidencias en ${escapeHtml(filterName)}</h3>
        <p>Prueba con otro término o selecciona otra categoría del portafolio de <strong>CorpYesca</strong>.</p>
        ${adminBtnHtml}
      </div>
    `;
    const addBtn = document.getElementById("emptyAddPhotoBtn");
    if (addBtn) addBtn.addEventListener("click", openAdminModal);
    return;
  }

  const cardsHtml = shown.map((proj) => {
    const safeId = escapeHtml(proj.id);
    const safeTitle = escapeHtml(proj.title);
    const safeCategory = escapeHtml(proj.categoryLabel || CATEGORY_LABELS[proj.category] || "");
    const safeDesc = escapeHtml(proj.description);
    const safeSpecs = escapeHtml(proj.specs);
    const safeImg = escapeHtml(sanitizeImageSrc(proj.image));
    const waLink = escapeHtml(buildWhatsappUrl(`Hola CorpYesca, vi el trabajo "${proj.title}" (${proj.categoryLabel}) en su catálogo y quiero cotizar algo similar.`));
    const tags = extractHighlightTags(proj);
    const tagsHtml = tags.length > 0
      ? `<div class="cy-tags-row">${tags.map((t) => `<span class="cy-mini-tag">${escapeHtml(t)}</span>`).join("")}</div>`
      : "";

    const thumbContent = safeImg
      ? `<img src="${safeImg}" alt="${safeTitle}" loading="lazy" onerror="this.outerHTML='<div class=&quot;thumb-placeholder&quot;><strong>CORPYESCA</strong><span>Vista previa pendiente</span></div>'" />`
      : `<div class="thumb-placeholder"><strong>CORPYESCA</strong><span>Sin imagen cargada</span></div>`;

    return `
      <article class="project-card">
        <div class="project-thumb" data-open-project="${safeId}">
          ${thumbContent}
          <span class="project-badge">${safeCategory}</span>
        </div>
        <div class="project-body">
          ${tagsHtml}
          <h3>${safeTitle}</h3>
          <p>${safeDesc}</p>
          <div class="project-specs">${safeSpecs}</div>
          <div class="project-actions">
            <button type="button" class="btn btn-outline btn-sm" data-open-project="${safeId}">Ver Ficha</button>
            <a href="${waLink}" target="_blank" rel="noopener noreferrer" class="btn btn-whatsapp btn-sm">Cotizar</a>
          </div>
        </div>
      </article>
    `;
  }).join("");

  const loadMoreHtml = filtered.length > shown.length
    ? `
      <div class="cy-load-more-wrap">
        <button type="button" class="btn btn-gold" id="cyLoadMoreBtn">Cargar más obras (${filtered.length - shown.length} restantes)</button>
      </div>
    `
    : "";

  grid.innerHTML = cardsHtml + loadMoreHtml;

  const loadMoreBtn = document.getElementById("cyLoadMoreBtn");
  if (loadMoreBtn) {
    loadMoreBtn.addEventListener("click", () => {
      visibleLimit += PAGE_STEP;
      renderProjects();
    });
  }
}

function renderVideos() {
  const grid = document.getElementById("videosGrid");
  if (!grid) return;

  grid.innerHTML = videos.map((vid) => {
    const safeVidId = encodeURIComponent(String(vid.id || "").replace(/\D/g, ""));
    const safeTitle = escapeHtml(vid.title);
    const safeUrl = escapeHtml(vid.url);
    const waLink = escapeHtml(buildWhatsappUrl(`Hola CorpYesca, vi su video "${vid.title}" en TikTok y me gustaría pedir presupuesto.`));

    return `
      <article class="video-card">
        <div class="video-frame-wrap">
          <iframe src="https://www.tiktok.com/embed/v2/${safeVidId}" title="${safeTitle}" allow="encrypted-media;" loading="lazy"></iframe>
        </div>
        <div class="video-info">
          <h3>${safeTitle}</h3>
          <div class="video-links">
            <a href="${safeUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-sm">Ver en TikTok ↗</a>
            <a href="${waLink}" target="_blank" rel="noopener noreferrer" class="btn btn-whatsapp btn-sm">Cotizar Obra</a>
          </div>
        </div>
      </article>
    `;
  }).join("");
}

function shareProjectDetails(proj) {
  const summary = `CorpYesca — ${proj.title} (${proj.categoryLabel}, ${proj.location}). ${proj.specs}. WhatsApp: +58 412-1054024.`;
  if (navigator.share) {
    navigator.share({ title: `CorpYesca | ${proj.title}`, text: summary, url: window.location.href }).catch(() => {});
    return;
  }
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(summary).then(() => {
      const btn = document.getElementById("modalShareBtn");
      if (btn) btn.textContent = "Copiado ✓";
    }).catch(() => {});
  }
}

function openProjectDetail(id) {
  const filtered = getFilteredProjects();
  const idx = filtered.findIndex((p) => String(p.id) === String(id));
  const proj = idx >= 0 ? filtered[idx] : projects.find((p) => String(p.id) === String(id));
  if (!proj) return;

  const prevProj = idx > 0 ? filtered[idx - 1] : null;
  const nextProj = idx >= 0 && idx < filtered.length - 1 ? filtered[idx + 1] : null;

  const waLink = escapeHtml(buildWhatsappUrl(`Hola CorpYesca, me interesa cotizar el proyecto: "${proj.title}" (${proj.categoryLabel} - ${proj.location}).`));
  const safeTitle = escapeHtml(proj.title);
  const safeCategory = escapeHtml(proj.categoryLabel || CATEGORY_LABELS[proj.category] || "");
  const safeLocation = escapeHtml(proj.location || "Ciudad Ojeda");
  const safeDesc = escapeHtml(proj.description);
  const safeSpecs = escapeHtml(proj.specs);
  const safeImg = escapeHtml(sanitizeImageSrc(proj.image));

  const imgBlock = safeImg
    ? `<img src="${safeImg}" alt="${safeTitle}" style="width:100%;max-height:380px;object-fit:cover;border-radius:12px;margin-bottom:1rem;" onerror="this.outerHTML='<div class=&quot;thumb-placeholder&quot; style=&quot;height:220px;border-radius:12px;margin-bottom:1rem;&quot;><strong>CORPYESCA</strong><span>Vista previa pendiente</span></div>'" />`
    : `<div class="thumb-placeholder" style="height:220px;border-radius:12px;margin-bottom:1rem;"><strong>CORPYESCA</strong><span>Sin imagen cargada</span></div>`;

  const navBlock = `
    <div class="cy-modal-nav">
      <button type="button" class="btn btn-outline btn-sm" id="modalPrevBtn" ${prevProj ? "" : "disabled"}>← Anterior</button>
      <span style="font-size:0.82rem;color:var(--text-muted);">${idx >= 0 ? `${idx + 1} de ${filtered.length}` : ""}</span>
      <button type="button" class="btn btn-outline btn-sm" id="modalNextBtn" ${nextProj ? "" : "disabled"}>Siguiente →</button>
    </div>
  `;

  document.getElementById("modalBody").innerHTML = `
    ${navBlock}
    ${imgBlock}
    <span class="badge-gold">${safeCategory} • 📍 ${safeLocation}</span>
    <h2 style="margin-bottom:0.6rem;">${safeTitle}</h2>
    <p style="color:var(--text-muted);margin-bottom:1rem;">${safeDesc}</p>
    <div class="project-specs" style="margin-bottom:1.25rem;"><strong>Especificaciones:</strong> ${safeSpecs}</div>
    <div class="cy-modal-cta-row">
      <a href="${waLink}" target="_blank" rel="noopener noreferrer" class="btn btn-whatsapp">Solicitar Presupuesto por WhatsApp (0412-1054024)</a>
      <button type="button" class="btn btn-outline" id="modalShareBtn">Compartir ficha</button>
    </div>
  `;

  const prevBtn = document.getElementById("modalPrevBtn");
  const nextBtn = document.getElementById("modalNextBtn");
  const shareBtn = document.getElementById("modalShareBtn");
  if (prevBtn && prevProj) prevBtn.addEventListener("click", () => openProjectDetail(prevProj.id));
  if (nextBtn && nextProj) nextBtn.addEventListener("click", () => openProjectDetail(nextProj.id));
  if (shareBtn) shareBtn.addEventListener("click", () => shareProjectDetails(proj));

  const modal = document.getElementById("projectModal");
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
}

function compressImageFile(file, maxWidth = 1280, quality = 0.78) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error("Error al leer archivo"));
    reader.onload = (ev) => {
      const img = new Image();
      img.onerror = () => reject(new Error("Error al cargar imagen"));
      img.onload = () => {
        const scale = Math.min(1, maxWidth / img.width);
        const width = Math.round(img.width * scale);
        const height = Math.round(img.height * scale);
        const canvas = document.createElement("canvas");
        canvas.width = width;
        canvas.height = height;
        canvas.getContext("2d").drawImage(img, 0, 0, width, height);
        resolve(canvas.toDataURL("image/jpeg", quality));
      };
      img.src = ev.target.result;
    };
    reader.readAsDataURL(file);
  });
}

const fileInputEl = document.getElementById("projImageFile");
if (fileInputEl) {
  fileInputEl.addEventListener("change", () => {
    const previewBox = document.getElementById("multiPreviewBox");
    const previewCount = document.getElementById("multiPreviewCount");
    const previewGrid = document.getElementById("multiPreviewGrid");
    const files = Array.from(fileInputEl.files || []);
    if (!files.length) {
      if (previewBox) previewBox.style.display = "none";
      if (previewGrid) previewGrid.innerHTML = "";
      return;
    }
    previewBox.style.display = "block";
    previewCount.textContent = `${files.length} foto(s) seleccionada(s) para agregar en lote:`;
    previewGrid.innerHTML = files.map((f) => {
      const tempUrl = URL.createObjectURL(f);
      return `<img src="${tempUrl}" alt="${escapeHtml(f.name)}" style="width:64px;height:64px;object-fit:cover;border-radius:8px;border:1px solid rgba(255,255,255,0.12);" />`;
    }).join("");
  });
}

document.getElementById("projectsGrid").addEventListener("click", (e) => {
  const trigger = e.target.closest("[data-open-project]");
  if (!trigger) return;
  openProjectDetail(trigger.getAttribute("data-open-project"));
});

document.querySelectorAll(".filter-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    currentFilter = btn.dataset.filter;
    visibleLimit = PAGE_STEP;
    renderProjects();
  });
});

document.querySelectorAll("[data-close-modal]").forEach((el) => el.addEventListener("click", closeProjectModal));
const openAdminBtnEl = document.getElementById("openAdminBtn");
if (openAdminBtnEl) openAdminBtnEl.addEventListener("click", openAdminModal);
document.querySelectorAll("[data-close-admin]").forEach((el) => el.addEventListener("click", closeAdminModal));

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    closeProjectModal();
    closeAdminModal();
  }
});

document.getElementById("addProjectForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  if (!isAdminModeEnabled()) return;
  const categorySelect = document.getElementById("projCategory");
  const fileInput = document.getElementById("projImageFile");
  const urlInputRaw = document.getElementById("projImageUrl").value.trim();

  const baseTitle = document.getElementById("projTitle").value.trim();
  const location = document.getElementById("projLocation").value.trim() || "Ciudad Ojeda";
  const specs = document.getElementById("projSpecs").value.trim();
  const description = document.getElementById("projDesc").value.trim();
  const category = categorySelect.value;
  const categoryLabel = CATEGORY_LABELS[category] || categorySelect.options[categorySelect.selectedIndex].text;

  const selectedFiles = Array.from(fileInput.files || []);
  const urlList = urlInputRaw ? urlInputRaw.split(",").map((s) => s.trim()).filter(Boolean) : [];

  if (selectedFiles.length === 0 && urlList.length === 0) {
    alert("Selecciona una o varias fotos o escribe rutas/URLs separadas por coma.");
    return;
  }

  const imageSources = [];
  try {
    for (const file of selectedFiles) {
      const compressed = await compressImageFile(file);
      const safeSrc = sanitizeImageSrc(compressed);
      if (safeSrc) imageSources.push(safeSrc);
    }
  } catch (_) {
    alert("Error al procesar una de las imágenes seleccionadas.");
    return;
  }

  for (const rawUrl of urlList) {
    const safeSrc = sanitizeImageSrc(rawUrl);
    if (safeSrc) imageSources.push(safeSrc);
  }

  if (imageSources.length === 0) {
    alert("No se encontraron imágenes válidas.");
    return;
  }

  const total = imageSources.length;
  const batchProjects = imageSources.map((imgSrc, idx) => ({
    id: `proj-${Date.now()}-${idx + 1}`,
    title: total > 1 ? `${baseTitle} (${idx + 1})` : baseTitle,
    category,
    categoryLabel,
    location,
    specs,
    description,
    image: imgSrc
  }));

  const nextProjects = [...batchProjects, ...projects];
  if (!saveStoredList(STORAGE_PROJECTS_KEY, nextProjects)) return;
  projects = nextProjects;
  renderProjects();
  e.target.reset();

  const previewBox = document.getElementById("multiPreviewBox");
  const previewGrid = document.getElementById("multiPreviewGrid");
  if (previewBox) previewBox.style.display = "none";
  if (previewGrid) previewGrid.innerHTML = "";

  closeAdminModal();
});

document.getElementById("addVideoForm").addEventListener("submit", (e) => {
  e.preventDefault();
  if (!isAdminModeEnabled()) return;
  const title = document.getElementById("vidTitle").value.trim();
  const url = document.getElementById("vidUrl").value.trim();
  const match = url.match(/video\/(\d+)/);
  if (!match) {
    alert("Pega un enlace válido de TikTok (que incluya /video/NUMEROS).");
    return;
  }
  const nextVideos = [{ id: match[1], title, url }, ...videos];
  if (!saveStoredList(STORAGE_VIDEOS_KEY, nextVideos)) return;
  videos = nextVideos;
  renderVideos();
  e.target.reset();
  closeAdminModal();
});

document.getElementById("clearProjectsBtn").addEventListener("click", () => {
  if (!isAdminModeEnabled()) return;
  projects = [];
  saveStoredList(STORAGE_PROJECTS_KEY, projects);
  renderProjects();
  closeAdminModal();
});

document.getElementById("resetDataBtn").addEventListener("click", () => {
  if (!isAdminModeEnabled()) return;
  localStorage.removeItem(STORAGE_VIDEOS_KEY);
  videos = [...DEFAULT_VIDEOS];
  renderVideos();
  closeAdminModal();
});

syncAdminModeUI();
renderProjects();
renderVideos();
