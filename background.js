let estado = "estudio";
let segundosRestantes = 1500; //25 min
let intervalo = null;
let corriendo = false;
let ultimaGuardada = Date.now();

// Cargar estado guardado al iniciar el service worker
function cargarEstado() {
    chrome.storage.local.get(["estado", "segundosRestantes", "corriendo", "ultimaGuardada"], (resultado) => {
        if (resultado.estado) {
            estado = resultado.estado;
            segundosRestantes = resultado.segundosRestantes || 1500;
            corriendo = resultado.corriendo || false;
            ultimaGuardada = resultado.ultimaGuardada || Date.now();
            
            // Si estaba corriendo, calcular el tiempo transcurrido
            if (corriendo) {
                const tiempoTranscurrido = Math.floor((Date.now() - ultimaGuardada) / 1000);
                segundosRestantes = Math.max(0, segundosRestantes - tiempoTranscurrido);
            }
        }
    });
}

// Guardar estado en storage
function guardarEstado() {
    chrome.storage.local.set({
        estado,
        segundosRestantes,
        corriendo,
        ultimaGuardada: Date.now()
    });
}

cargarEstado();

intervalo = setInterval(() => {

    if (corriendo) {
        segundosRestantes--;
        guardarEstado();

        if (segundosRestantes <= 0) {

            switch (estado) {
                case "estudio":

                    chrome.notifications.create({
                        type: "basic",
                        iconUrl: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==",
                        title: "Focus Mode",
                        message: "¡Tiempo de descanso!"
                    });

                    estado = "descanso";
                    segundosRestantes = 300; // 5 min
                    break;

                case "descanso":
                    chrome.notifications.create({
                        type: "basic",
                        iconUrl: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==",
                        title: "Focus Mode",
                        message: "¡Tiempo de estudio!"
                    });

                    estado = "estudio";
                    segundosRestantes = 1500; // 25 min
                    break;
            }
            guardarEstado();
        }
    }
}, 1000);

chrome.runtime.onMessage.addListener((mensaje, sender, responder) => {
    switch (mensaje.tipo) {
        case "obtenerEstado":
            responder({ estado, segundosRestantes, corriendo });
            break
        case "iniciarPausa":
            corriendo = !corriendo;
            ultimaGuardada = Date.now();
            guardarEstado();
            if (corriendo) {
                chrome.tabs.query({}, (tabs) => {
                    tabs.forEach(tab => {
                        chrome.tabs.sendMessage(tab.id, { tipo: "verificarBloqueo" });
                    });
                });
            }
            responder({ corriendo });
            break;
        case "reiniciar":
            estado = "estudio";
            segundosRestantes = 1500;
            corriendo = false;
            ultimaGuardada = Date.now();
            guardarEstado();
            responder({ estado, segundosRestantes, corriendo });
            break;
        default:
            console.warn("Mensaje desconocido:", mensaje.tipo);
            break;
    }
});

