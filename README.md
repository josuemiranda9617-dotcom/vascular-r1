# VASCULAR R1

PWA de estudio para la residencia de Cirugía Vascular Periférica y Terapia Endovascular del Hospital Nacional Zacamil, El Salvador. La versión 0.2.0 en revisión amplía el estudio de anatomía vascular, trauma y fasciotomías. La biblioteca incluye un atlas SVG, marcadores de lectura y notas personales. El simulador ofrece cuatro casos y el progreso programa repasos según los intentos.

## Instalación local

Requiere Node.js 22.12 o superior y npm.

```sh
npm ci
npm run dev
```

Vite muestra la URL de desarrollo. Para revisar el instalador PWA y el uso sin conexión, usa la compilación de producción:

```sh
npm run build
npm run preview
```

Abre la dirección de vista previa en Chrome. Deja que termine la primera carga con conexión y usa el botón **Instalar** o el menú de Chrome. El contenido integrado, fuentes e ilustraciones quedan disponibles desde el service worker. Los enlaces bibliográficos externos requieren internet. El almacenamiento es por origen y perfil del navegador. Desde **Mi progreso** puedes exportar un JSON o importarlo en otro dispositivo. La restauración confirmada reemplaza la copia local. La versión 0.2.0 lee el progreso y los respaldos v1 y exporta en formato v2, que incluye notas y marcadores.

## Verificación

```sh
npm run check
npm test
npx playwright install --no-shell chromium
npm run test:e2e
```

En un equipo con Chromium instalado se puede usar `VASCULAR_CHROMIUM=/ruta/a/chromium npm run test:e2e`. Playwright sirve la misma compilación con rutas relativas que se usa en Pages bajo `/vascular-r1/`. Verifica vistas de escritorio y móvil, flujos de estudio, persistencia y sincronización entre pestañas, simulación, copias, accesibilidad automatizada, elegibilidad de instalación y funcionamiento sin conexión. La instalación desde el menú de Chrome en Android o Windows requiere una comprobación en esos sistemas.

## Arquitectura

- `src/content` contiene lecciones, casos y referencias ampliables.
- `src/features` contiene panel, biblioteca, simulador, agenda y progreso.
- `src/lib` contiene navegación por hash, validación, puntuación y persistencia transaccional con IndexedDB.
- `public` contiene el icono, una imagen editorial original generada para el proyecto y dos esquemas didácticos originales. Los esquemas de simulación se identifican en pantalla.
- Vite genera los recursos con rutas relativas y precarga los archivos estáticos con Workbox.

## Publicación en GitHub Pages

1. En el pull request, revisa **Files changed** y comprueba que el flujo **Verificar aplicación** esté en verde. Si está en borrador, selecciona **Ready for review**.
2. Cuando se exija una aprobación, otra persona con acceso al repositorio puede seleccionar **Files changed → Review changes → Approve → Submit review**. El autor del PR puede integrarlo si las reglas de la rama lo permiten. Selecciona **Squash and merge → Confirm squash and merge** para integrarlo a `main`.
3. En el repositorio abre **Settings → Pages → Build and deployment**. En **Source**, selecciona **GitHub Actions**. Puedes cerrar los flujos sugeridos, ya que el repositorio incluye uno propio.
4. En **Actions → Publicar en GitHub Pages → Run workflow**, elige `main` y pulsa **Run workflow**. Al finalizar **Desplegar**, abre la URL HTTPS que muestra ese paso o **Settings → Pages**.
5. Abre la URL publicada en Chrome con internet y espera a que termine la carga. En Android, abre **⋮ → Añadir a pantalla de inicio → Instalar** cuando Chrome ofrezca esa opción. En Windows, usa el icono de instalación en la barra de direcciones o el botón **Instalar** de la app. Los nombres del menú pueden variar con la versión de Chrome.
6. Abre la app instalada, estudia un tema de prueba, cierra la app y vuelve a abrirla sin internet. Comprueba que puedes abrir una lección, iniciar un caso y ver el progreso guardado. Para trasladar progreso desde la vista previa u otro dispositivo, usa **Mi progreso → Exportar progreso** en el origen y **Importar progreso → Restaurar copia** en el destino.

El flujo de publicación se ejecuta manualmente desde `main`. La compilación de producción se guarda en `dist/` y utiliza rutas relativas.

## Alcance clínico y calendario

**Pendiente de validación clínica local en toda la versión 0.2.0.** El material se publica para estudio y simulación. Para la atención de pacientes, consulta los protocolos institucionales y al equipo supervisor. La práctica quirúrgica requiere supervisión.

| Material incluido | Pendiente de revisión por el equipo local |
| --- | --- |
| Trauma vascular e isquemia arterial aguda | Evaluación inicial, criterios de urgencia, decisiones sobre estudios y manejo, clasificación de Rutherford y extractos de consulta de guardia. |
| Fasciotomías, amputaciones y acceso arterial femoral | Indicaciones y preparación, anatomía aplicada, vigilancia posterior y compatibilidad con los protocolos institucionales. |
| Atlas vascular y anatomía arterial de miembro inferior | Cinco láminas seleccionables, relaciones vasculonerviosas, variantes y corte axial de pierna. Verificar orientación, estructuras y alcance con un especialista. |
| Doppler arterial y venoso y lectura inicial de angio-TAC | Terminología, interpretación, límites de los estudios y esquema de angio-TAC simulada. |
| Cuatro casos ficticios y sus evaluaciones | Trauma en fosa poplítea, dolor progresivo tras una fractura, elección de nivel de amputación y deterioro tras luxación de rodilla. Revisar hallazgos, respuestas esperadas, retroalimentación y guías de examen oral. |

La agenda de enero y febrero de 2027 es editable y provisional hasta recibir el programa oficial. Guarda únicamente objetivos académicos, respuestas e indicadores de estudio. Consulta [ROADMAP.md](ROADMAP.md) para ver los módulos previstos.
