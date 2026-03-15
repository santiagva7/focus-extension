chrome.storage.local.get("sitios", (resultado) => {
    const sitiosGuardados = resultado.sitios || [];
        const url = window.location.hostname;
        const bloqueado = sitiosGuardados.some(sitio => url.includes(sitio));
        if (bloqueado) {
            const overlay = document.createElement("div");
            overlay.id = "overlayId";

            document.body.appendChild(overlay);

            let segundos = 7;

            overlay.innerHTML = `
<div id="overlayBox">
<h1>Hola</h1>
<h2>Seguro que necesitas entrar?</h2>
<h2>Estás estudiando...</h2>
<button id="overlayButtonId" disabled> Entrar de todos modos (${segundos})
</button>
</div>`;



            const btn = document.getElementById("overlayButtonId");
            const interval = setInterval(() => {
                segundos--;
                btn.textContent = `Entrar de todos modos (${segundos})`

                if (segundos <= 0) {
                    clearInterval(interval);
                    btn.disabled = false;
                    btn.textContent = `Entrar de todos modos`
                }
            }, 1000);
            btn.addEventListener("click", () => {
                overlay.remove();
            })
        }
})