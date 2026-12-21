# Ricettario

Ricette, ingredienti e tecniche di cucina, in una web app installabile sul telefono.

**App:** https://loremagnani.github.io/Ricettario/

## Installarla sul telefono
- **iPhone (Safari):** apri il link → tasto Condividi → "Aggiungi alla schermata Home".
- **Android (Chrome):** apri il link → menu ⋮ → "Installa app" (o "Aggiungi a schermata Home").

Dopo la prima apertura funziona anche offline. Quando c'è connessione si aggiorna da sola.

## Struttura
- `data/ricette.js` — le ricette, divise per categoria
- `data/ingredienti.js` — le schede degli ingredienti
- `data/tecniche.js` — principi e tecniche
- `app.js`, `style.css`, `index.html` — l'app
- `sw.js` — funzionamento offline (a ogni aggiornamento si cambia `VERSIONE`)

Le ricette in cui compare un ingrediente o una tecnica vengono collegate in automatico.
