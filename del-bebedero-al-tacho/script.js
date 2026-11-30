
var CONFIG = {
  version: "Versión 1.1 · diciembre de 2026",

  links: {
    historia: "historia/index.html",   // Twine publicado dentro de este mismo sitio (funciona online y offline)
    formulario: "",                    // enlace del formulario anónimo
    videoExterno: ""                   // opcional: enlace público al video (YouTube, Drive con acceso público...)
  },

  video: {
    archivo: "",        // p. ej. "media/del-bebedero-al-tacho.mp4" (MP4 dentro del sitio)
    subtitulos: "",     // p. ej. "media/del-bebedero-al-tacho.vtt" (subtítulos en formato .vtt)
    portada: ""         // opcional: imagen que se ve antes de reproducir, p. ej. "img/portada-video.jpg"
  },

  // Transcripción del video: un párrafo por elemento. Sonidos entre corchetes.
  transcripcion: [
    // "[Sonido ambiente del campus. Pasos.]",
    // "Narrador: Todos los días, en el bebedero del área de Ingenierías..."
  ],

  // Dato real del equipo (versión D). Si "numero" queda vacío, el bloque no se muestra.
  dato: {
    numero: "",   // p. ej. "48 botellas"
    frase: "",    // p. ej. "contamos en el tacho junto al bebedero de Ingenierías en 5 días de clase."
    fuente: ""    // p. ej. "Conteo propio del equipo, del 1 al 5 de diciembre de 2026, a las 13:00 y 17:00."
  },

  team: [
    "Luque Pereyra, Andres Sebastian",
    "Quispe Rodriguez, Ricardo Alcides",
    "Gire Maita, Cristhian Hernan",
    "Machaca Cotrado, Mark Antony"
  ],

  // Declaración honesta: qué herramienta de IA, para qué y qué verificó el equipo.
  iaStatement: ""
};

/* ============================================================
   No hace falta tocar nada debajo de esta línea.
   ============================================================ */
(function () {
  function $(id) { return document.getElementById(id); }

  // Enlaces: los que tienen data-link toman su URL de CONFIG.links
  document.querySelectorAll("[data-link]").forEach(function (a) {
    var key = a.getAttribute("data-link");
    var url = CONFIG.links[key];
    if (url) {
      a.href = url;
      if (/^https?:/i.test(url)) { a.target = "_blank"; a.rel = "noopener"; a.insertAdjacentHTML("beforeend", '<span class="sr-only"> (se abre en otra pestaña)</span>'); }
    } else if (key === "videoExterno") {
      a.remove(); // es opcional: si no hay enlace, no se muestra
    } else {
      a.setAttribute("aria-disabled", "true");
      a.removeAttribute("href");
      a.textContent += " (enlace pendiente)";
    }
  });

  // Reproductor de video
  var player = $("player");
  if (player) {
    if (CONFIG.video.archivo) {
      var v = document.createElement("video");
      v.controls = true; v.preload = "metadata"; v.playsInline = true;
      v.setAttribute("aria-label", "Video: Del bebedero al tacho");
      if (CONFIG.video.portada) v.poster = CONFIG.video.portada;
      var s = document.createElement("source");
      s.src = CONFIG.video.archivo; s.type = "video/mp4"; v.appendChild(s);
      if (CONFIG.video.subtitulos) {
        var t = document.createElement("track");
        t.kind = "subtitles"; t.src = CONFIG.video.subtitulos; t.srclang = "es"; t.label = "Español"; t.default = true;
        v.appendChild(t);
      }
      player.appendChild(v);
    } else {
      player.innerHTML = '<p class="pendiente">Video pendiente de publicar.</p>';
    }
  }

  // Transcripción
  if (CONFIG.transcripcion.length && $("transcripcion")) {
    $("transcripcion").innerHTML = "";
    CONFIG.transcripcion.forEach(function (linea) {
      var p = document.createElement("p"); p.textContent = linea; $("transcripcion").appendChild(p);
    });
  }

  // Dato
  if (CONFIG.dato.numero && $("dato")) {
    $("dato-numero").textContent = CONFIG.dato.numero;
    $("dato-frase").textContent = CONFIG.dato.frase;
    $("dato-fuente").textContent = CONFIG.dato.fuente ? "Fuente: " + CONFIG.dato.fuente : "";
    $("dato").hidden = false;
  }

  // Pie de página
  if (CONFIG.team.length) $("team").textContent = "Equipo: " + CONFIG.team.join(" · ") + ".";
  $("version").textContent = CONFIG.version;
  $("ia").textContent = "Uso de IA: " + (CONFIG.iaStatement || "declaración pendiente.");
})();


