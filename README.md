# Rosaria Scialpi — Essayist & Reporter

Portfolio personale di **Rosaria Scialpi**, sviluppato in React + TypeScript + Tailwind CSS + Vite e pronto per la pubblicazione su GitHub Pages.

## Dove modificare testi, bio e link

Tutti i contenuti testuali (in italiano e in inglese), i link alle 4 sezioni di lavoro e l'indirizzo email si trovano in un unico file facilmente modificabile:

- `src/data/content.ts`
  - `SITE_CONTENT.email`: indirizzo email di contatto (`rosariascialpi.press@gmail.com`)
  - `SITE_CONTENT.home`: testi della Home (`Nice to meet you 👋`, introduzione, titoli)
  - `SITE_CONTENT.about`: biografia nella pagina *Something you need to know*
  - `WORK_CATEGORIES`: immagini, etichette e link esterni per *Investigative Reporting*, *Criticism & Literary Inquiry*, *Blog* e *My Substack*

## Come funziona il modulo contatti

Il modulo nella pagina **Contact me** invia i messaggi direttamente a `rosariascialpi.press@gmail.com` tramite **FormSubmit** (senza bisogno di server privato, compatibile con GitHub Pages).  
> **Nota importante al primo utilizzo:** la primissima volta che qualcuno invia un messaggio dal modulo online, FormSubmit invierà un'email automatica di conferma a `rosariascialpi.press@gmail.com`. Clicca sul link di attivazione una sola volta e tutti i messaggi successivi arriveranno subito nella tua casella di posta.

## Avvio locale e pubblicazione su GitHub

```bash
npm install
npm run dev      # anteprima locale
npm run build    # genera la cartella dist/ per GitHub Pages
```
