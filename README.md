# NookHarvest

Agenda dell'orto giorno per giorno, by **NookLabs**.

Ti dice ogni giorno cosa seminare in semenzaio e in piena terra, cosa trapiantare e cosa raccogliere, e tiene il conto di semine, raccolti, spese e guadagno.

## Funzioni

- **Giorno per giorno**: semenzaio, semina diretta, trapianti e raccolte per la data scelta, con i lavori del mese e la fase lunare. Per ogni semina in semenzaio dice se le piantine saranno pronte nel periodo giusto per il trapianto.
- **Conto alla rovescia per i trapianti**: dopo «Ho seminato» la sezione Trapianti mostra le tue piantine con i giorni che mancano («trapiantabili tra 12 giorni, dal 19 apr»).
- **Calendario** annuale di 35 colture, diviso in mezzi mesi, con zone climatiche (Nord pianura, collina/montagna, Centro, Sud e isole).
- **Schede colture**: germinazione, distanze, consociazioni, come fare i semi (con disegni dei passaggi), come conservare il raccolto, prezzi.
- **Pianifica**: scegli la data del trapianto e calcola quando seminare.
- **Le mie semine**: piantine messe a dimora, raccolte in kg, foto allegate, promemoria di germinazione, trapianto e raccolta.
- **Raccolto e guadagno**: prezzo di vendita al kg, acquisto a piantina, bustine di semi, tabella delle spese dell'orto e guadagno netto.

## Struttura

```
app/index.html      l'app completa (una sola pagina, nessuna dipendenza)
app/main.js         finestra Electron per la versione Windows
app/icon.png/.ico   icona
scripts/            build dello zip per Windows e LEGGIMI per l'utente
```

`app/index.html` è la stessa pagina che gira come artefatto su Claude (lì i dati si salvano nell'account) e dentro l'app Windows (lì dati e foto restano sul PC, in `%APPDATA%\Il mio orto`).

## Provarla

Basta aprire `app/index.html` in un browser.

Con Electron:

```bash
npm install
npm start
```

## Creare l'app per Windows

Su Windows:

```bash
npm install
npm run build:win
```

Il risultato è in `dist/NookHarvest-win32-x64/`.

Da Linux o macOS (senza Wine):

```bash
npm install
./scripts/build-win-linux.sh
```

Crea `dist/NookHarvest-Windows.zip`, pronto da distribuire. Lo zip scaricabile è nella sezione **Releases**.

## Aggiornamenti automatici

L'app Windows non va mai reinstallata: a ogni avvio (e ogni 6 ore mentre è aperta) scarica `app/index.html` dal ramo `main` di questa repo. Se la versione è più nuova la usa subito; se l'app è già aperta chiede «Aggiorna ora / Più tardi». Senza internet usa l'ultima versione scaricata.

Per pubblicare un aggiornamento:

1. modifica `app/index.html`;
2. aumenta il numero in `<meta name="nookharvest-version" content="1.1.0">`;
3. fai il push su `main`.

Il numero di versione si vede in fondo all'app. Solo se cambia `app/main.js` serve un nuovo zip nelle Releases.

## Note

Le date di semina e trapianto sono medie per la pianura padana e si spostano in base alla zona scelta. I prezzi di vendita sono indicativi e si possono cambiare dall'app.
