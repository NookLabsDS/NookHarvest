# NookHarvest - regole per Claude

- L'app è tutta in `app/index.html`. L'app Windows si aggiorna da sola scaricando questo file dal ramo `main`.
- A OGNI modifica di `app/index.html` aumenta il numero in `<meta name="nookharvest-version" content="...">` (e `version` in package.json). Senza aumento di versione l'app Windows non si aggiorna.
- Il file deve restare una pagina completa: inizia con `<!DOCTYPE html>`, finisce con `</html>`, oltre 50 KB. Altrimenti l'aggiornamento viene scartato.
- Dopo il push aggiorna anche l'artefatto Claude "NookHarvest" (slug 656f87d0-70f1-4054-b806-68454dfb6ffd) con lo stesso index.html.
- Non cambiare le chiavi di salvataggio (`orto.v1` in localStorage, doc `orto` nel db, IndexedDB `orto-foto`) né la cartella dati `%APPDATA%\Il mio orto`: contengono i dati degli utenti.
- Firma i commit come "NookLabs" (mai nome e cognome).
- `app/main.js` (il guscio) NON si aggiorna da solo: se lo cambi serve un nuovo zip nelle Releases.
