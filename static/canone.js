const modulo = document.getElementById("modulo");
const risultato = document.getElementById("risultato");

modulo.addEventListener("submit", async function (evento) {
    evento.preventDefault(); 

    const appartamento = {
        superficie_mq: Number(document.getElementById("superficie_mq").value),
        distanza_centro_km: Number(document.getElementById("distanza_centro_km").value),
        piano: Number(document.getElementById("piano").value)
    };
    
    const risposta = await fetch("/previsione", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(appartamento)
    });
    
    const dati = await risposta.json();
    risultato.textContent = "Canone stimato: " + dati.canone_mensile + " € al mese";
});