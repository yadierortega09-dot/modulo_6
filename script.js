// 🎯 Seleccionamos el botón y el body
const boton = document.querySelector("button");
const body = document.body;

// 💡 Creamos una variable para controlar el estado del color
let modoOscuro = false;

// ⚡ Función que alterna entre modo claro y oscuro
boton.addEventListener("click", () => {
  if (!modoOscuro) {
    body.style.backgroundColor = "#121212";
    body.style.color = "#f1f1f1";
    boton.textContent = "Modo Claro 🌞";
    boton.style.backgroundColor = "#f1f1f1";
    boton.style.color = "#121212";
  } else {
    body.style.backgroundColor = "#f5f7fa";
    body.style.color = "#222";
    boton.textContent = "Modo Oscuro 🌙";
    boton.style.backgroundColor = "#00bcd4";
    boton.style.color = "#fff";
  }

  // Cambiamos el estado
  modoOscuro = !modoOscuro;
});
