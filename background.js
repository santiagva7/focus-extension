let estado = "estudio";
let segundosRestantes = 1500 //25 min
let intervalo = null;
let corriendo = false;

intervalo = setInterval(() => {

    if (corriendo) {
        segundosRestantes--;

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
            responder({ estado, segundosRestantes, corriendo });
            break;
        default:
            console.warn("Mensaje desconocido:", mensaje.tipo);
            break;
    }
});

