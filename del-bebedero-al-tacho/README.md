# Del bebedero al tacho

Landing page del proyecto de la versión D (Sostenibilidad en campus y ciudad) del Taller de Narrativa Digital, UNSA.
Reúne el video, la historia interactiva (Twine) y el compromiso anónimo "Mañana, trae tu tomatodo".

## Estructura

```
del-bebedero-al-tacho/
├── index.html          estructura y contenido
├── styles.css          estilos (modo claro y oscuro automático, contraste AA)
├── script.js           CONFIGURACIÓN: enlaces, video, transcripción, dato, equipo, IA
├── img/
│   ├── LOGO_UNSA.png
│   └── miniatura.png   imagen para compartir en redes (og:image)
├── media/              video final (.mp4) y subtítulos (.vtt)
└── historia/
    ├── index.html      historia interactiva (Twine, Harlowe 3.3.9)
    └── clips/          clips de la historia: bebedero, companero, tacho, manana, cierre (.mp4 + .vtt)
```

## Qué completar

Todo se completa en `script.js` (bloque `CONFIG`) y en el pasaje `Configuracion` de la historia en Twine:

1. `links.formulario`: enlace del formulario anónimo (también en `$formulario` del Twine).
2. `video.archivo` y `video.subtitulos`: rutas del video final dentro de `media/`.
3. `transcripcion`: texto completo del video, sonidos entre corchetes.
4. `dato`: el conteo real del equipo (número, frase y fuente). Vacío = no se muestra.
5. `iaStatement`: declaración de uso de IA.

## Respaldo offline

Este mismo folder comprimido en ZIP funciona sin internet: abrir `index.html`.
Todas las rutas son relativas (la historia vuelve a `../index.html`).
Sin internet, las fuentes de Google se reemplazan por fuentes del sistema.


