# Agenda telefónica

Ejercicios 2.6 a 2.11. Es una aplicación hecha con React y Vite que permite agregar personas con su número, avisa si el nombre ya existe y filtra la lista por nombre. Los datos iniciales salen de `db.json`, que se sirve con `json-server`. Está dividida en los componentes `Filter`, `PersonForm` y `Persons`, que están en `src/components`.

Para arrancarla, ejecuta `npm install` y abre dos terminales:

- En una, `npm run server`, que sirve los datos en `http://localhost:3001/persons`.
- En la otra, `npm run dev`, que abre la aplicación en `http://localhost:5173` (en tu equipo puede variar el puerto).
