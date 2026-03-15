# Focus Extension

Una extensión de Chrome para ayudarte a gestionar y bloquear sitios distractores.

## Características

- ✅ Añadir sitios a una lista de bloqueo
- ✅ Almacenamiento persistente con Chrome Storage API
- ✅ Interfaz simple y fácil de usar
- ✅ Bloqueo de acceso a sitios específicos

## Instalación

### Modo de Desarrollo

1. Clona este repositorio
2. Abre Chrome y ve a `chrome://extensions/`
3. Activa el **Modo de desarrollador** (esquina superior derecha)
4. Haz clic en **Cargar extensión sin empaquetar**
5. Selecciona la carpeta del proyecto

### Uso

1. Haz clic en el icono de la extensión
2. Ingresa un sitio web en el campo de texto
3. Presiona el botón para añadirlo a la lista de bloqueo
4. La extensión bloqueará el acceso a estos sitios

## Estructura del Proyecto

```
focus-extension/
├── manifest.json          # Configuración de la extensión
├── background.js          # Script de fondo
├── popup/
│   ├── popup.html         # Interfaz de usuario
│   ├── popup.css          # Estilos
│   └── popup.js           # Lógica del popup
├── content/
│   ├── content.js         # Script de contenido
│   └── content.css        # Estilos de contenido
└── README.md              # Este archivo
```

## Requisitos

- Chrome/Chromium v88 o superior

## Contribuciones

Las contribuciones son bienvenidas. Para cambios importantes, abre un issue primero.

## Licencia

MIT
