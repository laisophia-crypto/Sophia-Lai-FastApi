const modulo = document.getElementById("modulo");
const risultato = document.getElementById("risultato");

modulo.addEventListener("submit", async function (evento) {
    evento.preventDefault(); // la pagina non si ricarica
    const colpo = {
        parola: document.getElementById("parola").value
    };

    const risposta = await fetch("/gioca", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(colpo)
    });

    const dati = await risposta.json();
    risultato.textContent = "Il server risponde: " + dati.risposta;
});