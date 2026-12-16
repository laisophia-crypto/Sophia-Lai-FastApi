## L'ambiente di lavoro

1. Che cos’è un codespace? Dove gira, e che cosa ti serve per usarlo da un altro computer?
1. Un codespace è un computer Linux nel cloud, collegato al mio repository.
Gira sui server di GitHub. Da un altro computer mi bastano un browser, internet e il mio account GitHub.

2. A che cosa serve l’ambiente virtuale .venv , e perché non deve finire su GitHub?
2. L'ambiente virtuale `.venv` tiene le librerie di questo progetto separate dalle altre.
Non va su GitHub perché è pesante e si può ricreare con `requirements.txt`.

3. Che differenza c’è tra Commit e Sync Changes?
3. Il Commit fa una "foto" del lavoro e la salva nel codespace.
Sync Changes invia quella foto a GitHub.


## Il primo server: ping-pong

1. Nel Passo 2 l’indirizzo principale risponde {"detail":"Not Found"} , con il codice 404; dopo il Passo 7 mostra la pagina. Che cosa è cambiato in main.py ?
1. In main.py ho aggiunto la rotta `/`, che mostra la pagina `index.html`.
Prima questa rotta non c'era, quindi il server rispondeva con l'errore 404.

2. Che differenza c’è tra la richiesta GET /gioca?parola=ping e la richiesta POST /gioca ? Dove viaggia la parola nei due casi?
2. Con GET la parola si scrive nell'indirizzo, dopo il `?`, e si vede.
Con POST la parola viaggia dentro la richiesta, scritta in JSON.

3. A che cosa serve la classe Colpo ? Che cosa risponde il server se nel JSON manca il campo parola ?
3. La classe `Colpo` dice al server che deve ricevere una `parola` di testo.
Se la parola manca, il server risponde con l'errore 422.

4. Molti servizi veri hanno una rotta come /ping , che risponde sempre la stessa cosa. A che cosa serve?
4. Serve a controllare che il server sia acceso.
Se risponde, vuol dire che sta funzionando bene.
