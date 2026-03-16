function verificarYBloquear() {
    chrome.runtime.sendMessage({ tipo: "obtenerEstado" }, (respuesta) => {
        if (!respuesta || !respuesta.corriendo) return;

        chrome.storage.local.get("sitios", (resultado) => {
            const sitios = resultado.sitios || [];
            const url = window.location.hostname;
            const bloqueado = sitios.some(sitio => url.includes(sitio));

            if (bloqueado && !document.getElementById("overlayId")) {
                const overlay = document.createElement("div");
                overlay.id = "overlayId";
                document.body.appendChild(overlay);

                let segundos = 7;

                overlay.innerHTML = `
                <div id="overlayBox">
                    <h1>Momento.</h1>
                    <h2>¿Seguro que necesitas entrar?</h2>
                    <h3>Estás concentrado...</h3>
                    <button id="overlayButtonId" disabled>Entrar de todos modos (${segundos})</button>
                </div>`;

                const btn = document.getElementById("overlayButtonId");
                const interval = setInterval(() => {
                    segundos--;
                    btn.textContent = `Entrar de todos modos (${segundos})`;
                    if (segundos <= 0) {
                        clearInterval(interval);
                        btn.disabled = false;
                        btn.textContent = `Entrar de todos modos`;
                    }
                }, 1000);

                btn.addEventListener("click", () => {
                    overlay.remove();
                });
            }
        });
    });
}

verificarYBloquear();

chrome.runtime.onMessage.addListener((mensaje) => {
    if (mensaje.tipo === "verificarBloqueo") {
        verificarYBloquear();
    }
});