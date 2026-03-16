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


function actualizarTimer() {
    chrome.runtime.sendMessage({ tipo: "obtenerEstado" }, (respuesta) => {
        estadoTexto.textContent = respuesta.estado;
        const minutos = Math.floor(respuesta.segundosRestantes / 60);
        const segundos = respuesta.segundosRestantes % 60;
        const minutosFormato = String(minutos).padStart(2, "0");
        const segundosFormato = String(segundos).padStart(2, "0");
        tiempoTexto.textContent = `${minutosFormato}:${segundosFormato}`;
        btnIniciarPausa.textContent = respuesta.corriendo ? "⏸" : "▶";
    });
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