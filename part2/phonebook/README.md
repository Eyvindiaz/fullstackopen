# Agenda telefónica

Ejercicios 2.6 a 2.17. Es una aplicación hecha con React y Vite que permite agregar personas, cambiar su número, borrarlas y filtrar la lista por nombre. Muestra avisos de éxito o de error durante 5 segundos. Los datos se guardan en `db.json`, que se sirve con `json-server`. Está dividida en los componentes `Filter`, `PersonForm`, `Persons` y `Notification`, que están en `src/components`. Las peticiones al servidor están en `src/services/persons.js` y usan la ruta relativa `/api/persons`. En desarrollo, Vite reenvía esas peticiones a `http://localhost:3001`, donde puede correr `json-server` o el backend de la Parte 3 (`phonebook-backend`).

Para arrancarla, ejecuta `npm install` y abre dos terminales:

- En una, `npm run server`, que sirve los datos en `http://localhost:3001/persons`.
- En la otra, `npm run dev`, que abre la aplicación en `http://localhost:5173` (en tu equipo puede variar el puerto).
