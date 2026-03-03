// ================= CONFIGURACIÓN =================
const META = 60;
const AVANCE = 15;

let jugadores = [];
let caballos = [
  { palo: "♠", posicion: 0 },
  { palo: "♥", posicion: 0 },
  { palo: "♦", posicion: 0 },
  { palo: "♣", posicion: 0 }
];

let mazo = [];
let juegoActivo = false;

const palos = ["♠", "♥", "♦", "♣"];
const valores = ["A","2","3","4","5","6","7","8","9","10","J","Q","K"];

// ================= CONFIGURAR JUGADORES =================

document.getElementById("btnConfigurar").addEventListener("click", () => {
  const num = parseInt(document.getElementById("numJugadores").value);
  const contenedor = document.getElementById("configJugadores");
  contenedor.innerHTML = "";

  for (let i = 0; i < num; i++) {
    contenedor.innerHTML += `
      <div>
        <input type="text" placeholder="Nombre jugador ${i+1}" id="nombre${i}">
        <select id="caballo${i}">
          <option value="♠">♠</option>
          <option value="♥">♥</option>
          <option value="♦">♦</option>
          <option value="♣">♣</option>
        </select>
      </div>
    `;
  }

  document.getElementById("btnIniciar").style.display = "inline-block";
});

// ================= INICIAR JUEGO =================

document.getElementById("btnIniciar").addEventListener("click", () => {
  const num = parseInt(document.getElementById("numJugadores").value);
  jugadores = [];
  let caballosElegidos = [];

  for (let i = 0; i < num; i++) {
    const nombre = document.getElementById(`nombre${i}`).value.trim();
    const caballo = document.getElementById(`caballo${i}`).value;

    if (!nombre) {
      alert("Todos los jugadores deben tener nombre");
      return;
    }

    if (caballosElegidos.includes(caballo)) {
      alert("No se pueden repetir caballos");
      return;
    }

    caballosElegidos.push(caballo);

    jugadores.push({
      nombre,
      caballo,
      puntos: 0
    });
  }

  iniciarRonda();
  actualizarMarcador();
});

// ================= INICIAR RONDA =================

function iniciarRonda() {
  caballos.forEach(c => c.posicion = 0);

  crearMazo();
  barajar();

  actualizarPista();
  actualizarMarcador();

  document.getElementById("btnCarta").disabled = false;
  document.getElementById("btnNuevaRonda").disabled = true;
  document.getElementById("cartaActual").textContent = "-";

  juegoActivo = true;
}

// ================= MAZO =================

function crearMazo() {
  mazo = [];
  for (let palo of palos) {
    for (let valor of valores) {
      mazo.push({ palo, valor });
    }
  }
}

function barajar() {
  mazo.sort(() => Math.random() - 0.5);
}

// ================= SACAR CARTA =================

document.getElementById("btnCarta").addEventListener("click", () => {
  if (!juegoActivo || mazo.length === 0) return;

  const carta = mazo.pop();

  const cartaDiv = document.getElementById("cartaActual");
  cartaDiv.textContent = `${carta.valor} ${carta.palo}`;
  cartaDiv.classList.add("animar");

  setTimeout(() => {
    cartaDiv.classList.remove("animar");
  }, 300);

  const caballo = caballos.find(c => c.palo === carta.palo);
  caballo.posicion += AVANCE;

  actualizarPista();
  actualizarMarcador();
  verificarGanador();
});

// ================= VERIFICAR GANADOR =================

function verificarGanador() {
  const ganadorCaballo = caballos.find(c => c.posicion >= META);

  if (!ganadorCaballo) return;

  juegoActivo = false;

  document.getElementById("btnCarta").disabled = true;
  document.getElementById("btnNuevaRonda").disabled = false;

  const jugadorGanador = jugadores.find(
    j => j.caballo === ganadorCaballo.palo
  );

  if (jugadorGanador) {
    jugadorGanador.puntos++;
    mostrarPopupGanador(`¡Ganó ${jugadorGanador.nombre}! 🏆`);
  } else {
    mostrarPopupGanador(`¡Ganó el caballo ${ganadorCaballo.palo}! 🐎`);
  }

  actualizarMarcador();
}

// ================= ACTUALIZAR PISTA =================

function actualizarPista() {
  const pista = document.getElementById("pista");
  pista.innerHTML = "";

  caballos.forEach(c => {
    pista.innerHTML += `
      <div class="pista-linea">
        <div class="caballo" style="left:${c.posicion}%">
          🐎 ${c.palo}
        </div>
        <div class="meta-bandera">🏁</div>
      </div>
    `;
  });
}

// ================= MARCADOR =================

function actualizarMarcador() {
  const marcador = document.getElementById("marcador");
  marcador.innerHTML = "";

  jugadores.forEach(j => {
    const caballoActual = caballos.find(c => c.palo === j.caballo);

    marcador.innerHTML += `
      <div class="jugador-card">
        <strong>${j.nombre}</strong><br>
        Caballo: ${j.caballo} 🐎<br>
        Posición actual: ${caballoActual.posicion}%<br>
        ⭐ Puntos: ${j.puntos}
      </div>
    `;
  });
}

// ================= NUEVA RONDA =================

document.getElementById("btnNuevaRonda").addEventListener("click", () => {
  iniciarRonda();
});

// ================= POPUP GANADOR =================

function mostrarPopupGanador(texto) {
  const popup = document.getElementById("popupGanador");
  const contenido = document.getElementById("popupContenido");

  contenido.innerHTML = texto;
  popup.classList.add("mostrar");

  setTimeout(() => {
    popup.classList.remove("mostrar");
  }, 3000);
}