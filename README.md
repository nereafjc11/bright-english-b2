# Bright English · B2 Learning Hub

Proyecto organizado separando HTML, CSS y JavaScript por módulo.

## Estructura

```text
bright_english_separated/
├── index.html              # Menú principal para navegar entre módulos
├── grammar.html            # Estructura HTML de Grammar
├── speaking.html           # Estructura HTML de Speaking
├── writing.html            # Estructura HTML de Writing
├── css/
│   ├── grammar.css
│   ├── speaking.css
│   └── writing.css
└── js/
    ├── grammar.js
    ├── speaking.js
    └── writing.js
```

## Cómo abrirlo

1. Descomprime la carpeta.
2. Abre `index.html` en un navegador.
3. Usa el menú superior para cambiar de módulo.

Mantén esta estructura de carpetas y los archivos juntos: los HTML enlazan sus CSS y JavaScript mediante rutas relativas.

## Notas

- Se han extraído los bloques `<style>` y los scripts JavaScript internos a archivos separados.
- Las dependencias externas originales (por ejemplo, bibliotecas cargadas desde CDN) se conservan en el HTML.
- El código funcional original se mantiene en cada módulo para reducir cambios de comportamiento.
- El módulo Speaking puede requerir conexión a Internet y permisos del micrófono, según sus funciones originales.


## Ajuste de desplazamiento

La ventana principal ahora ocupa exactamente el alto visible del navegador y no tiene scroll propio. El desplazamiento queda dentro del módulo abierto en el iframe, evitando la doble barra de scroll.


## Ajuste visual del contenedor

Se ha eliminado la franja informativa duplicada y el marco tipo tarjeta alrededor del módulo. Ahora el contenido ocupa todo el espacio bajo la navegación principal, para que se vea integrado en la aplicación y no como un panel pegado encima.
