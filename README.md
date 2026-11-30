# Encuesta de la clase

Laboratorio 1 — Programación Integrativa de Componentes Web, Unidad 2: React.

Estudiante: Amaro Benjamín Caiza Sandoval — NRC 36643.

## Cómo ejecutar

Requisitos: Node.js (22 LTS, 22.12 o superior para Vite 7) y npm.

Desde la raíz del proyecto:

```bash
npm install
npm run dev
```

Abrir la dirección que muestra Vite en la terminal (normalmente `http://localhost:5173`). Para generar la compilación de producción, ejecutar `npm run build`.

## Organización

- `src/components/`: los ocho componentes de la interfaz.
- `src/data/questions.js`: preguntas de prueba del kit.
- `src/App.jsx`: composición de registro, preguntas y administración.

La interfaz utiliza props y children. En este laboratorio todavía no hay estado ni eventos para guardar el registro o las respuestas.
