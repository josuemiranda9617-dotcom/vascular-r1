import type { ReferenceId } from './references'
import { advanced } from './advanced'

export type Accent = 'red' | 'teal' | 'amber' | 'blue' | 'purple'
export const categories = ['Emergencias', 'Ciencias básicas', 'Técnicas quirúrgicas', 'Imágenes'] as const
export type Category = (typeof categories)[number]

export interface Lesson {
  id: string
  title: string
  category: Category
  summary: string
  minutes: number
  accent: Accent
  priority?: boolean
  guard?: string[]
  sections: { title: string; text: string }[]
  references: ReferenceId[]
}

export const lessons: Lesson[] = [
  {
    id: 'trauma', title: 'Trauma vascular', category: 'Emergencias', minutes: 15, accent: 'red', priority: true,
    summary: 'Reconocimiento y evaluación inicial de lesiones arteriales y venosas.',
    guard: ['Describe mecanismo, evolución y examen neurovascular bilateral.', 'Hemorragia activa, hematoma expansivo o hipoperfusión distal exigen escalamiento inmediato.', 'En pacientes estables, discute si la imagen cambiará la conducta sin demorar el control de una lesión urgente.'],
    sections: [
      { title: 'Mecanismos y fisiopatología', text: 'Las heridas penetrantes pueden lesionar directamente la pared vascular. En el trauma cerrado, la tracción o compresión puede producir lesión intimal y trombosis incluso con una herida externa pequeña. Una lesión venosa concomitante puede agravar la hemorragia y el edema.' },
      { title: 'Examen y diagnóstico diferencial', text: 'Documenta perfusión, temperatura, pulsos o señales Doppler, fuerza y sensibilidad antes y después de una intervención sobre la extremidad. La asimetría de pulsos orienta, pero un pulso palpable puede coexistir con una lesión parcial. Considera lesión nerviosa, fractura, vasoespasmo y síndrome compartimental.' },
      { title: 'Estudios, decisiones y vigilancia', text: 'La angio-TAC ayuda a localizar y caracterizar lesiones cuando el estado clínico lo permite. En una lesión con hemorragia amenazante, las prioridades son el control de la hemorragia, la reanimación y la coordinación urgente con el equipo quirúrgico. Después del tratamiento, compara el examen neurovascular con el basal y vigila deterioro de la perfusión o signos compartimentales.' },
    ], references: ['trauma', 'brazilTrauma'],
  },
  {
    id: 'fasciotomias', title: 'Fasciotomías', category: 'Técnicas quirúrgicas', minutes: 12, accent: 'teal', priority: true,
    summary: 'Síndrome compartimental y preparación para la descompresión supervisada.',
    guard: ['Identifica dolor desproporcionado, dolor con el estiramiento pasivo y cambios seriados.', 'Un pulso distal conservado no descarta síndrome compartimental.', 'La presión compartimental es un complemento cuando el examen es incierto o poco fiable.'],
    sections: [
      { title: 'Indicación y anatomía aplicada', text: 'El aumento de presión dentro de un compartimento puede comprometer la perfusión tisular. Para preparar una discusión supervisada, identifica en una sección de la pierna los compartimentos anterior, lateral, posterior superficial y posterior profundo. En el antebrazo, revisa compartimentos volar, dorsal y lateral, y la relación con nervios mediano, ulnar y radial.' },
      { title: 'Preparación y objetivos operatorios', text: 'Verifica lado, mecanismo, examen basal, estructuras en riesgo y disponibilidad de material para manejo de la herida. El equipo supervisor determina posicionamiento, abordajes y extensión para liberar todos los compartimentos afectados. La práctica técnica y la medición de presiones requieren entrenamiento supervisado, equipo calibrado y protocolo local.' },
      { title: 'Cuidados posoperatorios', text: 'Documenta perfusión y función distal, tejidos de viabilidad dudosa y el plan de reevaluación. El seguimiento de la herida, el desbridamiento cuando corresponda y la estrategia de cierre requieren valoración seriada del equipo.' },
    ], references: ['compartment', 'whitesides', 'trauma'],
  },
  {
    id: 'amputaciones', title: 'Amputaciones', category: 'Técnicas quirúrgicas', minutes: 14, accent: 'amber', priority: true,
    summary: 'Selección del nivel, cicatrización y objetivos de rehabilitación.',
    sections: [
      { title: 'Discusión de indicaciones', text: 'Distingue la amenaza inmediata por infección o tejido no viable de una situación que permite evaluar revascularización. En la isquemia crónica amenazante de extremidad, la discusión multidisciplinaria explora posibilidades de salvamento y las metas funcionales de la persona.' },
      { title: 'Comparación de niveles', text: 'Para comparar los niveles infracondíleo y supracondíleo, considera perfusión, extensión de infección o necrosis, cobertura de tejidos y potencial de movilidad. Preservar la rodilla puede favorecer la rehabilitación si el nivel tiene posibilidad razonable de cicatrización. Las amputaciones digitales y transmetatarsianas también requieren considerar la viabilidad y las necesidades de descarga posteriores.' },
      { title: 'Preparación bajo supervisión', text: 'Lleva a la discusión del equipo una hipótesis del nivel, el examen vascular disponible, la estrategia para tejidos blandos y el plan de rehabilitación. Repasa control del dolor, cuidado de la herida, prevención de contracturas y seguimiento del miembro contralateral. La técnica requiere entrenamiento quirúrgico supervisado.' },
    ], references: ['pad'],
  },
  {
    id: 'anatomia-arterial', title: 'Anatomía arterial de miembro inferior', category: 'Ciencias básicas', minutes: 10, accent: 'blue',
    summary: 'Trayectos, reparos y relaciones del eje femoropoplíteo.',
    sections: [
      { title: 'Del ligamento inguinal a la rodilla', text: 'La ilíaca externa continúa como femoral común al pasar bajo el ligamento inguinal. La femoral profunda irriga gran parte del muslo. La continuación femoral atraviesa el hiato del aductor y pasa a llamarse poplítea.' },
      { title: 'Fosa poplítea y pulsos distales', text: 'El nervio tibial es superficial respecto de la vena y la arteria poplíteas en la organización típica de la fosa. La tibial anterior continúa como dorsal del pie. El pulso tibial posterior se busca detrás del maléolo medial. Reconoce que existen variantes anatómicas.' },
      { title: 'Correlación clínica', text: 'Explica cómo una lesión alrededor de la rodilla puede afectar arteria, vena y nervio. En un examen distal, compara ambos lados y relaciona los hallazgos motores y sensitivos con el mecanismo de lesión.' },
    ], references: ['anatomy'],
  },
  {
    id: 'isquemia-aguda', title: 'Isquemia arterial aguda', category: 'Emergencias', minutes: 11, accent: 'red',
    summary: 'Evaluación de viabilidad y reconocimiento de la amenaza de extremidad.',
    guard: ['Establece hora de inicio y examina perfusión, fuerza y sensibilidad.', 'La pérdida motora en un miembro hipoperfundido es un hallazgo de amenaza inmediata.', 'Comunica de inmediato el estado de la extremidad y evita demoras por estudios que no cambiarían la decisión urgente.'],
    sections: [
      { title: 'Presentación clínica y mecanismos', text: 'Es la disminución súbita de perfusión de una extremidad. Puede deberse a embolia, trombosis sobre enfermedad arterial o complicación de una reparación previa. Dolor, frialdad, palidez, alteración sensitiva o motora y pérdida de pulsos pueden aparecer en distinta combinación.' },
      { title: 'Clasificación de Rutherford aguda', text: 'I describe una extremidad viable. IIa corresponde a amenaza marginal, con alteración sensitiva nula o limitada y sin debilidad. IIb implica amenaza inmediata y puede presentar debilidad. III corresponde a daño irreversible, con anestesia y parálisis profundas. Interpreta los signos junto a las señales Doppler y la evolución.' },
      { title: 'Estudios y vigilancia', text: 'La selección de imagen y estrategia de revascularización depende de viabilidad, causa y recursos. Tras restaurar flujo, vigila recurrencia isquémica y complicaciones de reperfusión, incluido el síndrome compartimental.' },
    ], references: ['ischemia', 'pad'],
  },
  {
    id: 'accesos', title: 'Acceso arterial femoral', category: 'Técnicas quirúrgicas', minutes: 9, accent: 'purple',
    summary: 'Anatomía, preparación y revisión de riesgos del acceso guiado.',
    sections: [
      { title: 'Reconocimiento ecográfico', text: 'Revisa el trayecto de la arteria femoral común, su bifurcación y la relación variable con la vena. Identifica en un esquema la cabeza femoral y explica cómo la altura del acceso cambia el perfil de complicaciones. Anticipa calcificación, profundidad y vasos superpuestos.' },
      { title: 'Preparación y vigilancia', text: 'Discute indicación, lateralidad, equipo, alternativas y plan de hemostasia con el supervisor. El examen distal basal permite comparar cambios posteriores. Vigila sangrado, hematoma, dolor y cambios de perfusión tras el acceso.' },
    ], references: ['anatomy', 'trauma'],
  },
  {
    id: 'doppler', title: 'Doppler arterial y venoso', category: 'Imágenes', minutes: 10, accent: 'blue',
    summary: 'Lectura inicial de señales arteriales y compresibilidad venosa.',
    sections: [
      { title: 'Describe antes de interpretar', text: 'En el estudio arterial registra segmento, sentido del flujo, morfología y velocidades bajo condiciones técnicas apropiadas. Una señal distal monopásica puede sugerir alteración hemodinámica proximal y debe interpretarse con el resto del examen.' },
      { title: 'Compresibilidad venosa', text: 'En segmentos accesibles, la pérdida de compresibilidad orienta a trombosis. Usa Doppler y otras maniobras como complemento según el territorio y el protocolo. Un estudio limitado debe declarar qué segmentos no se evaluaron.' },
    ], references: ['duplex', 'pad'],
  },
  {
    id: 'angio-tac', title: 'Lectura inicial de angio-TAC', category: 'Imágenes', minutes: 10, accent: 'teal',
    summary: 'Revisión ordenada de planos y hallazgos de lesión vascular.',
    sections: [
      { title: 'Recorrido sistemático', text: 'Sigue la arteria en cortes consecutivos y confirma los hallazgos en planos reconstruidos. Registra el segmento sospechoso, la perfusión distal y las lesiones vecinas. Evalúa si la fase de contraste y los artefactos limitan la interpretación.' },
      { title: 'Describe el hallazgo y sus límites', text: 'Una interrupción focal de la columna de contraste, extravasación o un pseudoaneurisma son hallazgos diferentes. La reconstrucción tridimensional ayuda a comunicar relaciones espaciales. Correlaciona con las imágenes fuente, examen clínico y revisión del especialista.' },
    ], references: ['trauma', 'ischemia'],
  },
]

// Keep legacy lesson IDs stable for completion, bookmarks and agenda links.
for (const lesson of lessons) {
  const extension = advanced[lesson.id]
  if (extension) lesson.sections = [...lesson.sections, ...extension]
}
