/* Completa estos datos y vuelve a publicar. Lo que quede vacío se muestra como "pendiente". */
var CONFIG = {
  links: { video: "", historia: "", formulario: "" },
  team: [],          // ejemplo: ["Nombre Apellido", "Nombre Apellido"]
  iaStatement: ""    // ejemplo: "No se usó IA en el video. Se usó una herramienta de IA para revisar la redacción de los textos; el equipo verificó el contenido."
};
document.querySelectorAll("[data-link]").forEach(function (a) {
  var url = CONFIG.links[a.getAttribute("data-link")];
  if (url) { a.href = url; a.target = "_blank"; a.rel = "noopener"; }
  else { a.setAttribute("aria-disabled", "true"); a.setAttribute("role", "link"); a.textContent += " (enlace pendiente)"; a.addEventListener("click", function (e) { e.preventDefault(); }); }
});
if (CONFIG.team.length) document.getElementById("team").textContent = "Equipo: " + CONFIG.team.join(", ") + ".";
if (CONFIG.iaStatement) document.getElementById("ia").textContent = "Uso de IA: " + CONFIG.iaStatement;
var CONFIG = {
  links: {
    video: "https://drive.google.com/drive/folders/15oAFG09AFraul1KrCK7ZSupy1_dz3WYR?usp=sharing",        // enlace público del video
    historia: "https://twinery.org/2/#/stories/e0c391f1-d05b-4abd-8540-1e7aa184feef/play",     // historia de Twine publicada (HTML)
    formulario: "https://..."    // formulario anónimo
  },
  team: ["Nombre Apellido", "Nombre Apellido"],
  iaStatement: "Texto honesto sobre si se usó IA, para qué y qué verificó el equipo."
};

