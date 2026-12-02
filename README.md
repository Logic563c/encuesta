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

En 03-12 se compararon las referencias de los elementos DOM al responder, sustituir y borrar: conservaron su identidad y los datos de los formularios. El contador y las propiedades de los controles sí cambiaron. Una nueva ejecución del render no implica reemplazar nodos. Observaciones y pasos manuales: [auditoría](docs/AUDITORIA.txt).

## Uso de IA

Se utilizó ChatGPT como apoyo para la implementación de eventos y estado, la configuración de lint y la preparación de las comprobaciones del Laboratorio 2.
