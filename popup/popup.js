const btn = document.getElementById("button");
const btnIniciarPausa = document.getElementById("btnIniciarPausa");
const btnReinicio = document.getElementById("btnReinicio");

btn.addEventListener("click", () => {
    const input = document.getElementById("input");
    const valor = input.value;

    if (!valor) return;
    if (!valor.includes(".") || valor.includes(" ")) return;
     

    chrome.storage.local.get("sitios", (resultado) => {
        const sitiosActuales = resultado.sitios || [];
        if (sitiosActuales.includes(valor)) return;
        sitiosActuales.push(valor);
        chrome.storage.local.set({ sitios: sitiosActuales });
        renderSite(valor);
    });

    input.value = "";
});

chrome.storage.local.get("sitios", (resultado) => {
    const sitiosGuardados = resultado.sitios || [];
    sitiosGuardados.forEach((sitio) => {
        renderSite(sitio);
    })
})


function renderSite(sitio) {
    const nuevoSitio = document.createElement("li");
    nuevoSitio.innerHTML = `
    <span>${sitio}</span>
    <button class="btnEliminar"> X </button>`;
    const lista = document.getElementById("lista");
    lista.appendChild(nuevoSitio);

    const btnEliminar = nuevoSitio.querySelector(".btnEliminar");
    btnEliminar.addEventListener("click", () => {
        nuevoSitio.remove();

        chrome.storage.local.get("sitios", (resultado) => {
            const lista = resultado.sitios || [];
            const sitioEliminar = lista.filter(nuevoSitio => nuevoSitio !== sitio);

            chrome.storage.local.set({ sitios: sitioEliminar });
        });
    });
}

const estadoTexto = document.getElementById("estadoTexto");
const tiempoTexto = document.getElementById("tiempoTexto");

let estadoLocal = { estado: "estudio", segundosRestantes: 1500, corriendo: false };
let ultimaActualizacion = Date.now();

function actualizarTimer() {
    chrome.runtime.sendMessage({ tipo: "obtenerEstado" }, (respuesta) => {
        if (!respuesta) return;
        
        // Si el estado cambió, actualizar desde el service worker
        if (respuesta.corriendo !== estadoLocal.corriendo || 
            respuesta.estado !== estadoLocal.estado) {
            estadoLocal = respuesta;
            ultimaActualizacion = Date.now();
        } else if (estadoLocal.corriendo) {
            // Si sigue corriendo, calcular basándose en el tiempo local
            const tiempoTranscurrido = Math.floor((Date.now() - ultimaActualizacion) / 1000);
            estadoLocal.segundosRestantes = Math.max(0, respuesta.segundosRestantes - tiempoTranscurrido);
        } else {
            // Si está parado, sincronizar con el service worker
            estadoLocal = respuesta;
            ultimaActualizacion = Date.now();
        }
        
        actualizarUI();
    });
}

function actualizarUI() {
    estadoTexto.textContent = estadoLocal.estado;
    const minutos = Math.floor(estadoLocal.segundosRestantes / 60);
    const segundos = estadoLocal.segundosRestantes % 60;
    const minutosFormato = String(minutos).padStart(2, "0");
    const segundosFormato = String(segundos).padStart(2, "0");
    tiempoTexto.textContent = `${minutosFormato}:${segundosFormato}`;
    btnIniciarPausa.textContent = estadoLocal.corriendo ? "⏸" : "▶";
}

actualizarTimer();
setInterval(actualizarTimer, 1000);



btnIniciarPausa.addEventListener("click", () => {
    chrome.runtime.sendMessage({ tipo: "iniciarPausa" }, (respuesta) => {
        btnIniciarPausa.textContent = respuesta.corriendo ? "⏸" : "▶";
    });
});


btnReinicio.addEventListener("click", () => {
    chrome.runtime.sendMessage({ tipo: "reiniciar" });
    btnIniciarPausa.textContent = "▶";
});