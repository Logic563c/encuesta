# Encuesta de la clase

Laboratorios 1 y 2 — Programación Integrativa de Componentes Web, Unidad 2: React.

Estudiante: Amaro Benjamín Caiza Sandoval — NRC 36643.

## Cómo ejecutar

Entorno verificado: Node.js **22.23.5 LTS** y npm **10.9.9**. Usar estas versiones para reproducir la auditoría.

```bash
npm ci
npm run dev
npm run lint
npm run build
```

Abrir la dirección que muestra Vite (normalmente `http://localhost:5173`). Los comandos de lint y build se ejecutan en otra terminal o después de detener Vite.

## Organización

- `src/components/`: ocho componentes de la interfaz.
- `src/data/questions.js`: preguntas originales del kit.
- `src/App.jsx`: composición de registro, preguntas y administración; estado de respuestas y progreso derivado.

## Laboratorio 2

Las opciones y el texto son controlados. `App` conserva `answers` con `useState`, recibe `onAnswer(questionId, value)` y actualiza las respuestas con spread. El encabezado muestra el avance mediante `aria-live`. El botón permite borrar las respuestas. Cada `Panel` obtiene su identificador de `useId`.

Los datos bajan mediante props y los cambios suben mediante `onAnswer`. El progreso se calcula en cada render; las respuestas vacías o con espacios no cuentan. El borrado se deshabilita cuando no hay respuestas efectivas. `Panel` solo recibe `title` y `children`; su `h2` da nombre accesible a la sección mediante `aria-labelledby`.

Registro y administración conservan el alcance del Laboratorio 1. No se implementan rutas, listas con `map` ni persistencia.

## Verificaciones efectuadas

Con Node 22.23.5 y npm 10.9.9 pasaron `npm run lint` y `npm run build` (Vite 7.3.8, 38 módulos). La etapa 03-11 pasó 17 comprobaciones automatizadas en Chrome: las seis opciones, progreso de 0 a 3, cambios de respuesta, texto vacío y espacios, borrado, independencia de formularios y consola sin errores ni advertencias. Se comprobaron tres regiones con nombre accesible, 25 identificadores únicos y 21 referencias de accesibilidad válidas. `npm audit` informó cero vulnerabilidades.

También pasaron `npm ci`, lint y build en una clonación local limpia previa a la publicación. Se conserva ESLint 9.39.1 por compatibilidad con los plugins actuales, con su advertencia de fin de soporte visible.

En 03-12 se compararon las referencias de los elementos DOM al responder, sustituir y borrar: conservaron su identidad y los datos de los formularios. El contador y las propiedades de los controles sí cambiaron. Una nueva ejecución del render no implica reemplazar nodos. Observaciones y pasos manuales: [auditoría](docs/AUDITORIA.txt).

## Inspección y defensa

React Developer Tools 8.0.0 está instalada y habilitada en Firefox. Se comprobó Components con App seleccionado y Hooks → State desplegado tras responder con `gt5`, `shadow-dom` y «Una aplicación web para estudiantes». La inspección confirmó además `rendered by` y la jerarquía de componentes. Las [instrucciones y props comprobadas](docs/INSPECCION.txt) y el [guion de cinco minutos](docs/DEFENSA.txt) documentan la evidencia.

No se encontró el libro con las páginas 128–164; las prácticas de La Heladería siguen pendientes de comprobar. La valoración técnica de los cuatro criterios se incluye en [inspección](docs/INSPECCION.txt); la defensa individual sigue pendiente.

## Uso de IA

Se utilizó inteligencia artificial como apoyo para la implementación, revisión técnica, pruebas, documentación y preparación de la publicación del repositorio en GitHub.
