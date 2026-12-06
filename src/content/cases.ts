import type { Accent } from './lessons'
import type { ReferenceId } from './references'

export interface Question {
  prompt: string
  options: [string, string, string]
  correct: 0 | 1 | 2
  explanation: string
}

export interface ClinicalCase {
  id: string
  title: string
  difficulty: 'Inicial' | 'Intermedio' | 'Avanzado'
  minutes: number
  accent: Accent
  lesson: string
  presentation: string
  studies: { title: string; finding: string; image?: 'artery' }[]
  questions: Question[]
  diagnosis: string
  discussion: string
  oral: string
  oralGuide: string
  references: ReferenceId[]
}

export const cases: ClinicalCase[] = [
  {
    id: 'guardia-trauma', title: 'Trauma en fosa poplítea', difficulty: 'Inicial', minutes: 8, accent: 'red', lesson: 'trauma',
    presentation: 'Durante la guardia valoras a una persona de 26 años con traumatismo de rodilla. Está hemodinámicamente estable. El pie afectado está más frío que el contralateral, y los pulsos pedio y tibial posterior son difíciles de palpar. Conserva movilidad y sensibilidad.',
    studies: [
      { title: 'Doppler a pie de cama', finding: 'Traducción del hallazgo simulado: señal monopásica débil en el pie afectado y señal multipásica contralateral.' },
      { title: 'Angio-TAC', finding: 'Reconstrucción simulada. Sigue la columna de contraste a ambos lados y localiza la interrupción.', image: 'artery' },
    ],
    questions: [
      { prompt: '¿Cuál es la principal hipótesis vascular?', options: ['Trombosis venosa profunda aislada', 'Lesión de la arteria poplítea', 'Lesión del nervio peroneo aislada'], correct: 1, explanation: 'El mecanismo y la asimetría de la perfusión distal orientan a lesión arterial en la región de la rodilla. Una lesión nerviosa aislada no explica el cambio de las señales arteriales.' },
      { prompt: 'Con estabilidad hemodinámica y sin demorar el manejo, ¿qué estudio ayuda a localizar la lesión para el equipo vascular?', options: ['Radiografía simple como único estudio vascular', 'Ecografía venosa aislada', 'Angio-TAC de la extremidad'], correct: 2, explanation: 'La angio-TAC puede definir el segmento y el flujo distal si es factible y no retrasa el manejo urgente. Una radiografía aporta información ósea.' },
      { prompt: '¿Qué conducta priorizarías ante el deterioro de la perfusión?', options: ['Escalar de inmediato para valoración de revascularización y coordinación con trauma', 'Indicar reposo y control ambulatorio', 'Esperar a que aparezca parálisis antes de llamar'], correct: 0, explanation: 'La perfusión amenazada requiere coordinación urgente entre equipos. El déficit motor es un hallazgo avanzado que no debe esperarse para escalar.' },
    ],
    diagnosis: 'Lesión traumática de la arteria poplítea con hipoperfusión distal.',
    discussion: 'La interrupción del contraste y el examen asimétrico apoyan la hipótesis arterial. Discute con el equipo la estabilización ortopédica, la restauración del flujo y la vigilancia posrevascularización.',
    oral: 'Presenta el caso en 30 segundos. ¿Qué comunicarías al equipo vascular y qué vigilarías después?',
    oralGuide: 'Incluye mecanismo y hora del trauma, estado hemodinámico, pulsos y Doppler comparados, función sensitiva y motora, estudios disponibles y evolución. Después, vigila perfusión distal y signos de síndrome compartimental.',
    references: ['trauma'],
  },
  {
    id: 'guardia-compartimental', title: 'Dolor que progresa tras una fractura', difficulty: 'Intermedio', minutes: 7, accent: 'teal', lesson: 'fasciotomias',
    presentation: 'Una persona de 34 años está en vigilancia tras una fractura de tibia de alta energía. El dolor aumenta a pesar de analgesia, empeora al movilizar pasivamente los dedos y aparece parestesia progresiva. Aún se palpa el pulso pedio.',
    studies: [{ title: 'Revisar examen seriado', finding: 'El compartimento está tenso. El dolor con la movilización pasiva es nuevo y la alteración sensitiva progresa.' }],
    questions: [
      { prompt: '¿Qué diagnóstico merece evaluación inmediata?', options: ['Síndrome compartimental agudo', 'Claudicación intermitente', 'Insuficiencia venosa crónica'], correct: 0, explanation: 'El dolor creciente, dolor al estiramiento pasivo y los cambios sensitivos en el contexto de fractura apoyan esta sospecha. Un pulso palpable no la excluye.' },
      { prompt: '¿Cómo usarías la medición de presión compartimental?', options: ['Para descartar la urgencia si el pulso es palpable', 'Como complemento si el examen no es fiable o persisten dudas', 'Para retrasar la comunicación hasta tener una cifra'], correct: 1, explanation: 'La medición complementa el juicio clínico, especialmente cuando la valoración es difícil. En un cuadro convincente importa evitar demoras en la evaluación quirúrgica.' },
      { prompt: '¿Cuál es el objetivo de la discusión operatoria?', options: ['Liberar solamente el compartimento más accesible', 'Esperar la aparición de ausencia de pulso', 'Descomprimir adecuadamente los compartimentos afectados bajo supervisión'], correct: 2, explanation: 'La evaluación de los compartimentos afectados y la liberación completa son parte del plan del equipo supervisor.' },
    ],
    diagnosis: 'Síndrome compartimental agudo de la pierna.',
    discussion: 'Los cambios en exámenes seriados son decisivos. Tras la valoración urgente, el equipo planifica descompresión y seguimiento de tejidos y función distal.',
    oral: 'Identifica los compartimentos de la pierna y explica por qué un pulso conservado no resuelve la sospecha.',
    oralGuide: 'Anterior, lateral, posterior superficial y posterior profundo. Una arteria principal puede mantener flujo pulsátil aunque la perfusión tisular del compartimento esté comprometida.',
    references: ['compartment'],
  },
  {
    id: 'nivel-amputacion', title: 'Discusión del nivel de amputación', difficulty: 'Avanzado', minutes: 9, accent: 'amber', lesson: 'amputaciones',
    presentation: 'Una persona de 67 años con diabetes y enfermedad arterial periférica presenta tejido no viable en antepié. Está estable y el equipo ya completó la evaluación de salvamento. Se debe discutir un plan que considere cicatrización y funcionalidad.',
    studies: [
      { title: 'Revisar evaluación vascular simulada', finding: 'La perfusión del pie sigue limitada y el equipo solicita valorar qué tejidos proximales tienen cobertura y perfusión razonables.' },
      { title: 'Consultar rehabilitación', finding: 'Antes del cuadro actual caminaba de manera independiente y desea conservar la mayor movilidad posible.' },
    ],
    questions: [
      { prompt: '¿Qué factores deben guiar la selección del nivel?', options: ['El tiempo de quirófano como único criterio', 'Viabilidad, extensión de la lesión, cobertura y potencial funcional', 'La edad como criterio único'], correct: 1, explanation: 'El plan debe considerar viabilidad y cicatrización, necesidades de control de infección, posibilidades funcionales y preferencias de la persona.' },
      { prompt: 'Tras acordar el plan quirúrgico, ¿qué componente debe acompañar el seguimiento?', options: ['Rehabilitación, cuidado de la herida y protección de la extremidad contralateral', 'Solo cambio de apósitos hasta el alta', 'Solo control de radiografías'], correct: 0, explanation: 'El plan multidisciplinario incorpora rehabilitación, control del dolor, vigilancia de la cicatrización y cuidado de la extremidad contralateral.' },
    ],
    diagnosis: 'Pérdida tisular distal en el contexto de isquemia crónica amenazante de extremidad.',
    discussion: 'El nivel se decide de forma individual con los hallazgos de perfusión, tejidos y funcionalidad. Este caso plantea principios de planificación quirúrgica supervisada.',
    oral: '¿Cómo explicarías a la persona la relación entre conservar longitud y lograr una herida que cicatrice?',
    oralGuide: 'Explica el beneficio funcional de preservar tejido y articulaciones cuando es viable, y la posibilidad de una nueva intervención si el nivel no cicatriza. Vincula el plan con la movilidad previa, la rehabilitación y las preferencias de la persona.',
    references: ['pad'],
  },
]
