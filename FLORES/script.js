// 🎶 Reproducir/Pausar música
const playBtn = document.getElementById("playBtn");
const musica = document.getElementById("musica");
const estado = document.getElementById("estadoMusica");

let isPlaying = false;

playBtn.addEventListener("click", () => {
  if (isPlaying) {
    musica.pause();
    playBtn.innerHTML = `<ion-icon name="play-circle-outline"></ion-icon>`;
    estado.textContent = "Escucha tu canción 🎶";
  } else {
    musica.play();
    playBtn.innerHTML = `<ion-icon name="pause-circle-outline"></ion-icon>`;
    estado.textContent = "Flores Amarillas 💛🌼";
  }
  isPlaying = !isPlaying;
});

musica.addEventListener("ended", () => {
  playBtn.innerHTML = `<ion-icon name="play-circle-outline"></ion-icon>`;
  estado.textContent = "Haz clic para escuchar tu canción 🎶";
  isPlaying = false;
});

// 🌼 Generar flores animadas originales
function crearFlor() {
  const flor = document.createElement("div");
  flor.classList.add("flor");
  flor.textContent = "🌼";
  flor.style.left = Math.random() * 100 + "vw"; 
  flor.style.fontSize = (1 + Math.random() * 2) + "em"; 
  flor.style.animationDuration = (8 + Math.random() * 7) + "s"; 
  document.body.appendChild(flor);

  setTimeout(() => {
    flor.remove();
  }, 15000);
}

setInterval(crearFlor, 1000);

// 💌 Mostrar carta con loader
function mostrarCarta() {
  const loader = document.getElementById("loader");
  const carta = document.getElementById("carta");
  const btn = document.querySelector(".btn-carta");

  btn.style.display = "none";
  loader.classList.remove("oculto");

  setTimeout(() => {
    loader.classList.add("oculto");
    carta.classList.remove("oculto");
  }, 2000);
}

// 🌸 Animación flores amarillas
function activarFloresAmarillas() {
  const container = document.getElementById("floresAmarillasContainer");
  
  if (!container.classList.contains("oculto")) return;

  container.classList.remove("oculto");
  container.style.display = "block";

  for (let i = 0; i < 15; i++) {
    const flor = document.createElement("div");
    flor.classList.add("flower");
    flor.textContent = "🌼";
    flor.style.left = Math.random() * 90 + "vw";
    const duracion = 4 + Math.random() * 3;
    const delay = Math.random() * 2;
    flor.style.animation = `caerFloresAmarillas ${duracion}s linear ${delay}s forwards`;
    container.appendChild(flor);
  }

  setTimeout(() => {
    container.innerHTML = "";
    container.style.display = "none";
    container.classList.add("oculto");
  }, 6000);
}
// 🌸 Activar lluvia de flores amarillas
function activarFloresAmarillas() {
  const container = document.getElementById("floresAmarillasContainer");
  container.classList.remove("oculto");

  for (let i = 0; i < 50; i++) {  // más flores = lluvia intensa
    const flor = document.createElement("div");
    flor.classList.add("flower");
    flor.textContent = "🌼";
    flor.style.left = Math.random() * 90 + "vw";
    flor.style.fontSize = (1.5 + Math.random() * 2.5) + "em"; // tamaños variados
    const duracion = 5 + Math.random() * 5;
    const delay = Math.random() * 3;
    flor.style.animation = `caerFloresAmarillas ${duracion}s linear ${delay}s forwards`;
    container.appendChild(flor);
  }

  setTimeout(() => {
    container.innerHTML = "";
    container.classList.add("oculto");
  }, 8000); // tiempo suficiente para que todas caigan
}

