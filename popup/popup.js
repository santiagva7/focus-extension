const btn = document.getElementById("button");

btn.addEventListener("click", () => {
    const input = document.getElementById("input");
    const valor = input.value;

    chrome.storage.local.get("sitios", (resultado) => {
        const sitiosActuales = resultado.sitios || [];
        sitiosActuales.push(valor);
        chrome.storage.local.set({ sitios: sitiosActuales });
        renderSite(valor);
    });

    input.value = "";
});

chrome.storage.local.get("sitios", (resultado) => {
    const sitiosGuardados = resultado.sitios || [];
    sitiosGuardados.forEach((sitio) =>{
       renderSite(sitio);
    })
})


function renderSite(sitio) {
    const nuevoSitio = document.createElement("li");
    nuevoSitio.textContent = sitio;
    const lista = document.getElementById("lista");
    lista.appendChild(nuevoSitio);
}