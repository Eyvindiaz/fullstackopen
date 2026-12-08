# Países

Ejercicios 2.18 a 2.20. Es una aplicación hecha con React y Vite que busca países por nombre usando la API pública de `restcountries` del curso. Si hay más de 10 coincidencias pide afinar la búsqueda, si hay entre 2 y 10 muestra la lista con un botón `show`, y si hay una sola muestra la capital, el área, los idiomas, la bandera y el clima actual de la capital, que se consulta en OpenWeatherMap. Está dividida en los componentes `Country`, `CountryList` y `Weather`, que están en `src/components`, y las peticiones están en `src/services`.

Para arrancarla, ejecuta `npm install` y después `npm run dev`.
Abre en `http://localhost:5173` (en tu equipo puede variar el puerto).

Para ver el clima necesitas una clave gratuita de OpenWeatherMap. Crea el archivo `.env.local` en esta carpeta con una sola línea, `VITE_WEATHER_KEY=` seguido de tu clave, y reinicia `npm run dev`. Ese archivo no se sube a Git.
