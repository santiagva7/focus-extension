let estado = "estudio";
let segundosRestantes = 1500 //25 min
let intervalo = null;

intervalo = setInterval(() => {
    segundosRestantes--;

    if (segundosRestantes <= 0){
        if (estado === "estudio"){
            estado = "descanso";
            segundosRestantes = 300; // 5 min
        }else {
            estado = "estudio";
            segundosRestantes = 1500;}
    }
}, 1000);

chrome.runtime.onMessage.addListener((mensaje, sender, responder) => {
    if (mensaje.tipo == "obtenerEstado"){
        responder({estado, segundosRestantes});
    } 
});