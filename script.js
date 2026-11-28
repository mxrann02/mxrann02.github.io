/* =========================================================
   JAVASCRIPT - Portafolio de Marian Beltran
   ========================================================= */

/* ----- 1. Menú de celular ----- */
const botonMenu = document.getElementById("boton-menu");
const navegacion = document.getElementById("navegacion");
botonMenu.addEventListener("click", () => {
  const abierto = navegacion.classList.toggle("abierta");
  botonMenu.setAttribute("aria-expanded", abierto);
});
navegacion.querySelectorAll("a").forEach((a) =>
  a.addEventListener("click", () => {
    navegacion.classList.remove("abierta");
    botonMenu.setAttribute("aria-expanded", "false");
  })
);


/* ----- 2. Proyectos en vivo -----
   Cada proyecto carga su página real dentro de un iframe.
   El iframe se dibuja al tamaño real (1280 px de ancho en escritorio,
   390 px en celular) y luego lo encogemos con "scale" para que quepa. */
const ANCHO_REAL = { escritorio: 1280, celular: 390 };

function ajustarIframe(vista) {
  const pantalla = vista.querySelector(".pantalla");
  const iframe = pantalla.querySelector("iframe");
  if (!iframe) return;

  const modo = vista.classList.contains("modo-celular") ? "celular" : "escritorio";
  const barra = modo === "celular" ? 22 : 28;          // alto de la barrita de arriba
  const escala = pantalla.clientWidth / ANCHO_REAL[modo];

  iframe.style.width = ANCHO_REAL[modo] + "px";
  iframe.style.height = (pantalla.clientHeight - barra) / escala + "px";
  iframe.style.transform = "scale(" + escala + ")";
}

document.querySelectorAll(".proyecto").forEach((proyecto) => {
  const vista = proyecto.querySelector(".vista");
  const pantalla = vista.querySelector(".pantalla");
  const botones = vista.querySelectorAll(".vista-botones button");

  // Crea el iframe con la página del proyecto
  const iframe = document.createElement("iframe");
  iframe.src = proyecto.dataset.url;
  iframe.title = "Vista previa de " + proyecto.querySelector("h3").textContent;
  iframe.loading = "lazy";
  pantalla.appendChild(iframe);
  ajustarIframe(vista);

  // Botones Escritorio / Celular
  botones.forEach((boton) => {
    boton.addEventListener("click", () => {
      botones.forEach((b) => {
        b.classList.remove("activo");
        b.setAttribute("aria-pressed", "false");
      });
      boton.classList.add("activo");
      boton.setAttribute("aria-pressed", "true");

      vista.classList.toggle("modo-celular", boton.dataset.modo === "celular");
      // Esperamos a que termine la animación del tamaño para reajustar
      setTimeout(() => ajustarIframe(vista), 360);
      ajustarIframe(vista);
    });
  });
});

// Si cambia el tamaño de la ventana, reajustamos todos
window.addEventListener("resize", () => {
  document.querySelectorAll(".vista").forEach(ajustarIframe);
});


/* ----- 3. Preguntas frecuentes ----- */
document.querySelectorAll(".pregunta-boton").forEach((boton) => {
  boton.addEventListener("click", () => {
    const respuesta = boton.nextElementSibling;
    const abierta = boton.getAttribute("aria-expanded") === "true";
    boton.setAttribute("aria-expanded", !abierta);
    respuesta.style.maxHeight = abierta ? null : respuesta.scrollHeight + "px";
  });
});
