# MeteoApp

Applicazione React + Vite per mostrare previsioni meteo. Progetto minimale con routing, Redux e integrazione con Weatherbit (o API simili).

## Prerequisiti
- Node.js (>= 16)
- npm o yarn

## Installazione
1. Clona il repository e entra nella cartella del progetto:
   ```bash
   cd /Applications/MAMP/htdocs/meteoApp/meteoapp
   ```
2. Installa le dipendenze:
   ```bash
   npm install
   ```

## Variabili d'ambiente
Crea un file `.env` o `.env.production` nella root del progetto (dove si trova `package.json`) e aggiungi le variabili con prefisso `VITE_`:

```dotenv
VITE_WEATHERBIT_API_URL=https://api.weatherbit.io/v2.0/forecast/daily
VITE_WEATHERBIT_API_KEY=tuo_api_key
```

Note:
- Con Vite accedi alle variabili in codice con `import.meta.env.VITE_...`.
- Non committare chiavi sensibili in git.

## Avvio in sviluppo
```bash
npm run dev
```
Apri http://localhost:5173 (o l'URL mostrato da Vite).

## Build per produzione
```bash
npm run build
npm run preview   # per testare la build localmente
```

## Struttura consigliata
- `src/`
  - `components/` — componenti riutilizzabili (es. `Hero.jsx`, `Footer.jsx`)
  - `screens/` o `pages/` — viste principali (es. `home-screen`)
  - `redux/` — store e slice
  - `api.jsx` — istanza Axios (usa `import.meta.env.VITE_*`)
  - `App.jsx`, `main.jsx`, `App.css`

## Note utili / Debug
- I file su macOS e Linux sono case-sensitive: `Hero.jsx` ≠ `hero.jsx`.
- Se modifichi nomi file, riavvia il dev server (`npm run dev`) perché Vite a volte non aggiorna i rename.
- Per aprire file da terminale con VS Code, installa il comando `code` (Command Palette → "Shell Command: Install 'code' command in PATH" sulla versione non-AppStore di VS Code).
- Se lo sfondo animato copre i componenti, verifica ordine DOM, `z-index` e `pointer-events: none` sullo sfondo.
- Importa Bootstrap CSS in `src/main.jsx`:
  ```js
  import 'bootstrap/dist/css/bootstrap.min.css'
  ```
  Importare il JS di Bootstrap (`bootstrap.bundle.min.js`) è necessario solo per i componenti che richiedono il comportamento JS (modal, tooltip, collapse).

## Esempi di script utili (package.json)
- `dev`: avvia Vite in sviluppo
- `build`: crea la build di produzione
- `preview`: serve la build per preview

## Licenza
Aggiungi qui la licenza del progetto (es. MIT) se necessario.