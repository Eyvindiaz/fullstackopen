# Parte 0 - Diagramas

## 0.4: Nueva nota en la aplicación tradicional

```mermaid
sequenceDiagram
    participant browser
    participant server

    Note right of browser: El usuario escribe en el campo de texto y hace clic en Save

    browser->>server: POST https://studies.cs.helsinki.fi/exampleapp/new_note
    activate server
    Note left of server: El servidor guarda la nota (content y date) en el arreglo notes
    server-->>browser: 302 Found, Location: /exampleapp/notes
    deactivate server

    Note right of browser: El navegador sigue la redirección y recarga la página de notas

    browser->>server: GET https://studies.cs.helsinki.fi/exampleapp/notes
    activate server
    server-->>browser: documento HTML
    deactivate server

    browser->>server: GET https://studies.cs.helsinki.fi/exampleapp/main.css
    activate server
    server-->>browser: archivo CSS
    deactivate server

    browser->>server: GET https://studies.cs.helsinki.fi/exampleapp/main.js
    activate server
    server-->>browser: archivo JavaScript
    deactivate server

    Note right of browser: El navegador ejecuta el JavaScript, que pide el JSON al servidor

    browser->>server: GET https://studies.cs.helsinki.fi/exampleapp/data.json
    activate server
    server-->>browser: [{ "content": "nota nueva", "date": "2026-12-8" }, ... ]
    deactivate server

    Note right of browser: El navegador ejecuta la función callback que dibuja las notas, ya con la nueva incluida
```

## 0.5: Aplicación de una sola página (SPA)

```mermaid
sequenceDiagram
    participant browser
    participant server

    browser->>server: GET https://studies.cs.helsinki.fi/exampleapp/spa
    activate server
    server-->>browser: documento HTML
    deactivate server

    browser->>server: GET https://studies.cs.helsinki.fi/exampleapp/main.css
    activate server
    server-->>browser: archivo CSS
    deactivate server

    browser->>server: GET https://studies.cs.helsinki.fi/exampleapp/spa.js
    activate server
    server-->>browser: archivo JavaScript
    deactivate server

    Note right of browser: El navegador ejecuta spa.js, que pide el JSON al servidor

    browser->>server: GET https://studies.cs.helsinki.fi/exampleapp/data.json
    activate server
    server-->>browser: [{ "content": "HTML is easy", "date": "2023-1-1" }, ... ]
    deactivate server

    Note right of browser: El navegador ejecuta la función callback que dibuja las notas en la página
```

## 0.6: Nueva nota en la aplicación de una sola página

```mermaid
sequenceDiagram
    participant browser
    participant server

    Note right of browser: El usuario escribe en el campo de texto y hace clic en Save

    Note right of browser: El controlador del evento submit llama a preventDefault(), así la página no se recarga. Crea la nota, la agrega a la lista local y vuelve a dibujar las notas

    browser->>server: POST https://studies.cs.helsinki.fi/exampleapp/new_note_spa
    activate server
    Note right of browser: Content-Type: application/json, cuerpo: { "content": "nota nueva", "date": "2026-12-08T08:30:00.000Z" }
    server-->>browser: 201 Created
    deactivate server

    Note right of browser: El navegador se queda en la misma página y no hace más peticiones
```
