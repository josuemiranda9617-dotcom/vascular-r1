# Hoja de ruta

## Fase 1 · Primera versión funcional

- PWA React, TypeScript y Vite con instalación compatible con Chrome, recursos precargados sin conexión y publicación estática preparada.
- Panel académico, búsqueda global con tildes opcionales, navegación adaptable, biblioteca con ocho lecciones, favoritos, temas completados y bibliografía enlazada.
- Consulta rápida de guardia y preparación quirúrgica inicial centrada en trauma, fasciotomías y amputaciones.
- Tres simulaciones ficticias de dificultad progresiva. Incluyen estudios solicitables, una reconstrucción de angio-TAC esquemática, decisiones clínicas y quirúrgicas, resolución posterior a las respuestas, retroalimentación, práctica oral y modo evaluación por caso.
- Agenda provisional de enero y febrero de 2027 con objetivos editables por mes y frecuencia diaria, semanal o mensual. Progresión posterior hacia accesos, Doppler y angio-TAC.
- Persistencia en IndexedDB, historial, errores para repasar y copia de respaldo JSON con validación y confirmación de restauración.
- Pruebas unitarias y de navegador. Flujos de GitHub Actions para revisión y publicación manual.

## Fase 2 · Primera entrega de 0.2.0

- Atlas arterial y venoso esquemático con cinco láminas, incluida una sección axial de pierna. Pendientes los cortes de las demás extremidades y los abordajes operatorios ilustrados.
- Trauma y fasciotomías ampliados con preparación, reparos, instrumental, vigilancia, medición compartimental y discusión oral. Pendientes las clasificaciones detalladas por región, los diagramas de reparación y los abordajes ilustrados por territorio.
- Caso avanzado con hallazgos por etapas. Pendientes simulación ramificada, más preguntas y evaluaciones acumulativas.
- Notas, marcadores y agenda de repaso por caso. El seguimiento actual registra lectura e intentos de práctica. Queda pendiente validar competencias con rúbricas supervisadas.

## Siguiente entrega · Cobertura clínica y académica

- Revisar las lecciones con el equipo local y registrar estado de aprobación, revisor y fecha. Incorporar el programa oficial de residencia cuando esté disponible.
- Ampliar ciencias básicas, patologías vasculares, atlas quirúrgico y catálogo ilustrado de instrumental. Completar los módulos de fundamentos y amputaciones, con perfusión, selección de nivel, colgajos, instrumental y rehabilitación.
- Incorporar clasificaciones y calculadoras, validando fórmulas, límites, unidades y resultados con conjuntos de referencia.
- Construir el buscador farmacológico tras validar fuentes, dosis y ajustes. Identificar de forma explícita los protocolos institucionales cuando estén autorizados.
- Añadir imágenes multiplanares autorizadas, ondas Doppler y más simulaciones de guardia con decisiones ramificadas.

## Fase 3 · Seguimiento avanzado y actualización

- Añadir plantillas para presentación de pacientes y bitácora quirúrgica con identificadores anónimos.
- Desarrollar tarjetas independientes, exámenes acumulativos, preguntas abiertas, glosario fuera del atlas y rúbricas de competencias para transición a R2.
- Publicar un catálogo de literatura con DOI o PMID, autoría, fecha, evidencia y pertinencia clínica. Programar la recopilación periódica con revisión humana antes de incorporar nuevas recomendaciones.
- Ampliar las comprobaciones en Android, Windows instalado, tabletas y lectores de pantalla.

## Límites de la versión inicial

- El modo evaluación comparte el banco inicial de simulaciones. El repaso se abre desde el historial y los intentos en curso permanecen en memoria hasta enviarse.
- Las ilustraciones y hallazgos simulados sirven para práctica. El material clínico requiere revisión local antes de considerarse validado para la residencia. El [inventario de validación](README.md#alcance-clínico-y-calendario) identifica las lecciones, esquemas, casos y evaluaciones pendientes.
- El contenido integrado se instala en una sola descarga. El progreso se conserva por navegador y origen; el intercambio entre dispositivos se realiza con un archivo de respaldo.
