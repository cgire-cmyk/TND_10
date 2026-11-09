# Del bebedero al tacho

Landing page del proyecto de la versión D (Sostenibilidad en campus y ciudad) del Taller de Narrativa Digital, UNSA.
Reúne el video, la historia interactiva (Twine) y el compromiso anónimo "Mañana, trae tu tomatodo".

## Archivos

- `index.html`: estructura y contenido.
- `styles.css`: estilos (modo claro y oscuro automático).
- `script.js`: aquí se completan los enlaces, el equipo y la declaración de IA.

No necesita instalar nada. Abre `index.html` en el navegador o usa la extensión Live Server de VS Code.

## Qué completar (en `script.js`)

```js
var CONFIG = {
  links: {
    video: "https://...",        // enlace público del video
    historia: "https://...",     // historia de Twine publicada (HTML)
    formulario: "https://..."    // formulario anónimo
  },
  team: ["Nombre Apellido", "Nombre Apellido"],
  iaStatement: "Texto honesto sobre si se usó IA, para qué y qué verificó el equipo."
};
```

Mientras un enlace esté vacío, su botón aparece en gris como "(enlace pendiente)".

## Publicar en GitHub Pages

1. Crea un repositorio y sube estos tres archivos a la raíz.
2. En el repositorio: Settings → Pages → Source: "Deploy from a branch" → rama `main`, carpeta `/ (root)`.
3. Espera uno o dos minutos. La dirección queda como `https://TU-USUARIO.github.io/NOMBRE-DEL-REPO/`.

## Antes de entregar

- [ ] Los tres enlaces abren desde otra cuenta y desde el celular.
- [ ] El video tiene subtítulos.
- [ ] Hay nombres en créditos y una declaración de IA veraz.
- [ ] Si agregan un dato ambiental, llevará fecha, lugar y fuente.
- [ ] No se subieron contraseñas ni claves al repositorio.

## Notas de diseño y accesibilidad

- Una sola columna en móvil; enlaces con texto descriptivo; foco visible con teclado.
- Respeta `prefers-reduced-motion` y el modo oscuro del sistema.
- Tipografías de Google Fonts (Bricolage Grotesque y Public Sans) con alternativas del sistema si no cargan.
