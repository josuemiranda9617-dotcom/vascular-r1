type Structure = { name: string; english: string; path: string; color: string; note: string }
const artery = '#fb7185'
const vein = '#60a5fa'
const nerve = '#fbbf24'
const structure = (name: string, english: string, path: string, note: string, color = artery): Structure =>
  ({ name, english, path, color, note })

export const atlas = [
  { title: 'Aorta y pelvis', view: 'Esquema anterior', structures: [
    structure('Arco aórtico', 'Aortic arch', 'M140 95 V65 C140 10 235 10 235 65 V100', 'Origen habitual de tronco braquiocefálico, carótida común izquierda y subclavia izquierda. La relación con tráquea y esófago cambia a lo largo del arco.'),
    structure('Aorta torácica descendente', 'Descending thoracic aorta', 'M235 106 V145', 'Desciende en el mediastino posterior. Las ramas segmentarias intercostales contribuyen a la irrigación medular.'),
    structure('Aorta abdominal', 'Abdominal aorta', 'M235 151 V237 M234 165 H177 M234 183 H279 M234 201 H181', 'Cruza el hiato aórtico alrededor de T12. Identifica tronco celíaco, mesentérica superior, renales y mesentérica inferior antes de la bifurcación, habitualmente cerca de L4.'),
    structure('Ilíacas comunes', 'Common iliac arteries', 'M233 240 L187 273 M237 240 L282 273', 'Se bifurcan en ilíacas interna y externa. La vena ilíaca común izquierda suele quedar bajo la arteria ilíaca común derecha.'),
    structure('Ilíaca interna', 'Internal iliac artery', 'M184 279 L202 307 M284 279 L264 307', 'El patrón de ramas pélvicas es variable. El origen de la obturatriz puede relacionarse con la epigástrica inferior y la corona mortis.'),
    structure('Ilíaca externa', 'External iliac artery', 'M180 279 L145 319 M288 279 L323 319', 'Se convierte en femoral al cruzar bajo el ligamento inguinal.'),
  ] },
  { title: 'Miembro inferior', view: 'Eje longitudinal', structures: [
    structure('Femoral común', 'Common femoral artery', 'M213 22 L213 64', 'En el triángulo femoral la vena suele ser medial y el nervio femoral lateral.'),
    structure('Femoral profunda', 'Deep femoral artery', 'M208 67 Q169 80 154 128 M176 94 L133 110', 'Ramas circunflejas y perforantes irrigan el muslo. Su origen es variable.'),
    structure('Femoral', 'Femoral artery', 'M215 67 Q242 94 230 137', 'Pasa por el canal aductor y cruza el hiato para continuar como poplítea.'),
    structure('Poplítea', 'Popliteal artery', 'M229 143 L220 174', 'Habitualmente profunda respecto a la vena y al nervio tibial. Evalúa su continuidad en el trauma de rodilla.'),
    structure('Tibial anterior', 'Anterior tibial artery', 'M215 179 Q172 190 175 264', 'Atraviesa la membrana interósea y sigue el compartimento anterior. Puede nacer por encima del nivel habitual.'),
    structure('Tronco tibioperoneo', 'Tibioperoneal trunk', 'M224 179 V203', 'Segmento habitual entre el origen de la tibial anterior y la bifurcación tibial posterior y fibular.'),
    structure('Tibial posterior', 'Posterior tibial artery', 'M229 209 Q266 228 266 278', 'Pasa detrás del maléolo medial con el paquete neurovascular tibial.'),
    structure('Fibular', 'Fibular artery', 'M217 208 Q201 240 211 281', 'Transcurre cerca de la fíbula y puede dominar la perfusión distal.'),
    structure('Arterias del pie', 'Pedal arteries', 'M174 270 Q175 303 207 311 Q243 330 268 284', 'La rama plantar profunda de la dorsal del pie se comunica con el arco plantar. El esquema representa esa conexión.'),
  ] },
  { title: 'Carótidas y miembro superior', view: 'Eje longitudinal', structures: [
    structure('Carótida común', 'Common carotid artery', 'M123 135 V72', 'En la vaina carotídea se relaciona con yugular interna y vago. La altura de su bifurcación es variable.'),
    structure('Carótidas interna y externa', 'Internal and external carotid arteries', 'M121 66 Q95 54 93 20 M126 66 Q152 50 157 20 M149 43 L173 34', 'La interna carece de ramas cervicales habituales. La externa da ramas cervicales y faciales. Su posición relativa varía.'),
    structure('Subclavia', 'Subclavian artery', 'M120 143 Q194 105 245 144', 'Pasa posterior al escaleno anterior y continúa como axilar en el borde lateral de la primera costilla. La vena subclavia es anterior al escaleno anterior.'),
    structure('Axilar', 'Axillary artery', 'M250 148 Q278 164 285 190', 'El pectoral menor define sus tres porciones. Los fascículos del plexo braquial se nombran respecto a la segunda porción.'),
    structure('Braquial', 'Brachial artery', 'M286 196 L283 246', 'Desde el borde inferior del redondo mayor hasta la bifurcación habitual en fosa cubital. Allí se sitúa medial al tendón del bíceps y lateral al mediano.'),
    structure('Radial', 'Radial artery', 'M279 251 Q255 274 251 322', 'Cruza la tabaquera anatómica y contribuye principalmente al arco palmar profundo.'),
    structure('Ulnar o cubital', 'Ulnar artery', 'M288 251 Q315 274 317 322', 'En la muñeca se relaciona con el nervio ulnar y contribuye principalmente al arco superficial. La bifurcación braquial puede ser alta.'),
  ] },
  { title: 'Drenaje venoso', view: 'Sistemas superficial y profundo', structures: [
    structure('Eje profundo', 'Deep venous system', 'M217 286 V195 Q220 143 208 91 L210 38 M236 290 L225 196', 'Venas tibiales con frecuencia pares drenan a poplítea, luego femoral e ilíaca externa. La vena femoral forma parte del sistema profundo.', vein),
    structure('Safena magna', 'Great saphenous vein', 'M147 292 Q128 182 155 105 Q171 73 207 78', 'Asciende medial, anterior al maléolo medial. Drena en la femoral común en la unión safenofemoral.', '#34d399'),
    structure('Safena menor', 'Small saphenous vein', 'M305 292 Q313 212 278 182 L225 177', 'Pasa detrás del maléolo lateral. La terminación poplítea es frecuente y variable.', '#34d399'),
    structure('Perforantes', 'Perforating veins', 'M153 162 H209 M148 233 H209', 'Conectan sistemas superficial y profundo a través de la fascia. Considera dirección del flujo y competencia valvular al interpretar dúplex.', vein),
  ] },
  { title: 'Compartimentos de pierna', view: 'Corte axial de pierna izquierda visto desde distal · anterior arriba', structures: [
    structure('Anterior', 'Anterior compartment', 'M155 103 Q221 53 270 106 L238 153 L177 150 Z', 'Tibial anterior, extensores, arteria tibial anterior y nervio fibular profundo.', '#fb7185'),
    structure('Lateral', 'Lateral compartment', 'M282 108 Q322 126 325 183 L275 184 L252 156 Z', 'Fibulares largo y corto. El nervio fibular superficial emerge distalmente hacia el tejido subcutáneo.', '#c084fc'),
    structure('Posterior profundo', 'Deep posterior compartment', 'M161 174 L247 163 L277 198 Q235 235 164 218 Z', 'Flexores profundos, tibial posterior y pedículos tibial posterior y fibular. Se sitúa profundo al sóleo.', '#60a5fa'),
    structure('Posterior superficial', 'Superficial posterior compartment', 'M143 218 Q227 266 302 198 Q325 265 240 299 Q159 307 143 218 Z', 'Gastrocnemio, sóleo y plantar. El plano entre ambos compartimentos posteriores es relevante durante descompresión.', '#34d399'),
    structure('Tibia', 'Tibia', 'M123 115 L161 143 L145 190 Q108 186 113 156 Z', 'Borde medial palpable para orientar el corte y localizar la vía posteromedial.', '#94a3b8'),
    structure('Fíbula', 'Fibula', 'M265 165 L282 150 L298 172 L283 190 Z', 'El nervio fibular común rodea el cuello proximal. Este corte representa la diáfisis.', '#94a3b8'),
    structure('Paquete tibial posterior', 'Posterior tibial neurovascular bundle', 'M207 187 h10', 'Arteria y venas tibiales posteriores próximas al nervio tibial en el compartimento posterior profundo.', nerve),
  ] },
]
