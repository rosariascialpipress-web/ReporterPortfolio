import workInvestigative from '../assets/images/work-investigative.png';
import workCriticism from '../assets/images/work-criticism.png';
import workBlog from '../assets/images/work-blog.png';
import workSubstack from '../assets/images/work-substack.png';

/**
 * ============================================================================
 * FILE DI CONFIGURAZIONE CONTENUTI — ROSARIA SCIALPI PORTFOLIO
 * ----------------------------------------------------------------------------
 * Puoi modificare facilmente testi, link, email e biografia direttamente qui,
 * poi salvare e fare commit su GitHub per aggiornare il sito.
 * ============================================================================
 */

export type Language = 'en' | 'it';
export type PageRoute = 'home' | 'about' | 'contact';

export interface WorkCategory {
  id: 'investigative' | 'criticism' | 'blog' | 'substack';
  url: string;
  label: Record<Language, string>;
  image: string;
  imageAlt: Record<Language, string>;
}

export const SITE_CONTENT = {
  // Titolo nell'header in alto a sinistra
  brand: 'Rosaria Scialpi - Essayist & Reporter',

  // Indirizzo email di destinazione del modulo contatti e del footer
  email: 'rosariascialpi.press@gmail.com',

  // Endpoint FormSubmit per inviare i messaggi direttamente via email anche su GitHub Pages
  formSubmitEndpoint: 'https://formsubmit.co/ajax/rosariascialpi.press@gmail.com',

  nav: {
    en: {
      about: 'Something you need to know',
      contact: 'Contact me',
      langLabel: 'English',
    },
    it: {
      about: 'Qualcosa su di me',
      contact: 'Contattami',
      langLabel: 'Italiano',
    },
  },

  home: {
    en: {
      heroTitle: 'Unpacking reality, one story at a time',
      introGreeting: 'Nice to meet you 👋',
      intro1:
        'I am Rosaria Scialpi, an Italian essayist and reporter decoding social phenomena and cultural transformations through a humanist lens.',
      intro2:
        'Combining on-the-ground investigative reporting with essays on literature and gender issues, I look beneath the daily noise to trace how we lived, read, and thought in the past—and how we do so today.',
      marqueeAbout: 'About me',
      worksHeadingLine1: 'HAVE A LOOK THROUGH MY',
      worksHeadingLine2: 'PREVIOUS WORKS',
      marqueeTouch: "Let's stay in touch!",
      gotInMind: 'GOT SOMETHING IN MIND?',
      feelFree: 'Feel free to contact me at:',
      copied: 'Email copied to clipboard',
    },
    it: {
      heroTitle: 'Decodificare la realtà, una storia alla volta',
      introGreeting: 'Nice to meet you 👋',
      intro1:
        'Sono Rosaria Scialpi, saggista e giornalista investigativa italiana impegnata a leggere i fenomeni sociali e le trasformazioni culturali attraverso uno sguardo umanistico.',
      intro2:
        'Unendo il reportage sul campo alla saggistica su letteratura e questioni di genere, scavo sotto il rumore quotidiano per ricostruire come abbiamo vissuto, letto e pensato nel passato—e come lo facciamo oggi.',
      marqueeAbout: 'Chi sono',
      worksHeadingLine1: 'DAI UNO SGUARDO AI MIEI',
      worksHeadingLine2: 'LAVORI PRECEDENTI',
      marqueeTouch: 'Restiamo in contatto!',
      gotInMind: 'HAI UN PROGETTO IN MENTE?',
      feelFree: 'Scrivimi pure a:',
      copied: 'Email copiata negli appunti',
    },
  },

  about: {
    en: {
      title: 'Beyond The Surface',
      subtitle: 'of a Made in Italy Zillenial',
      paragraphs: [
        {
          parts: [
            'I am Rosaria Scialpi, a philologist, essayist, and investigative reporter from Southern Italy. My work lives at the intersection of journalism, literature, and cultural inquiry, driven by a desire to look beyond mainstream narratives and uncover what history and the news often leave behind.',
          ],
        },
        {
          parts: [
            'My background is rooted in on-the-ground journalism. I have spent years covering cultural shifts and complex environmental crises in Southern Italy for the investigative press, bringing a critical, humanistic eye to pressing social issues.',
          ],
        },
        {
          parts: [
            'This same commitment to challenging the canon shapes my research and audio work. I previously taught Women’s History, focusing on recovering marginalized women’s lives. Today, I continue that exploration as the creator and host of ',
            { text: 'Mitipedia', italic: true },
            ', a podcast dedicated to the lesser-known, non-canonical versions of classical myths and Mediterranean folklore.',
          ],
        },
        {
          parts: [
            'Alongside my reporting and cross-media projects, I work as a literary critic and editor of non-fiction books, and I have published two award-winning volumes of poetry: ',
            { text: 'Lembi di verità', italic: true },
            ' (2022) and ',
            { text: 'La faglia empirea', italic: true },
            ' (2024).',
          ],
        },
      ],
    },
    it: {
      title: 'Oltre La Superficie',
      subtitle: 'di una Zillenial Made in Italy',
      paragraphs: [
        {
          parts: [
            'Sono Rosaria Scialpi, filologa, saggista e giornalista investigativa del Sud Italia. Il mio lavoro nasce all’incrocio tra giornalismo, letteratura e ricerca culturale, spinto dal desiderio di guardare oltre le narrazioni dominanti e riportare alla luce ciò che la storia e la cronaca spesso lasciano ai margini.',
          ],
        },
        {
          parts: [
            'La mia formazione affonda le radici nel giornalismo sul campo. Per anni ho seguito trasformazioni culturali e complesse crisi ambientali nel Mezzogiorno per la stampa d’inchiesta, portando uno sguardo critico e umanistico sulle urgenze sociali.',
          ],
        },
        {
          parts: [
            'Questo stesso impegno nel mettere in discussione il canone orienta la mia ricerca e i miei progetti audio. Ho insegnato Storia delle Donne, dedicandomi al recupero di biografie femminili marginalizzate. Oggi porto avanti questa esplorazione come autrice e conduttrice di ',
            { text: 'Mitipedia', italic: true },
            ', un podcast dedicato alle varianti meno note e non canoniche dei miti classici e del folklore mediterraneo.',
          ],
        },
        {
          parts: [
            'Accanto al reportage e ai progetti crossmediali, lavoro come critica letteraria ed editor di saggistica, e ho pubblicato due raccolte poetiche premiate a livello nazionale: ',
            { text: 'Lembi di verità', italic: true },
            ' (2022) e ',
            { text: 'La faglia empirea', italic: true },
            ' (2024).',
          ],
        },
      ],
    },
  },

  contact: {
    en: {
      headlineTop: 'Want to work together, pitch a project,',
      headlineBold: 'or share a story tip?',
      subtitle: "Drop me a line using the form—I'd love to hear from you.",
      nameLabel: 'Name & Surname',
      emailLabel: 'E-mail',
      messageLabel: 'Tell me more',
      requiredTag: '(required)',
      submit: 'Send',
      sending: 'Sending...',
      sentTitle: 'Message sent!',
      sentBody:
        'Thank you for reaching out. Your message has been sent to rosariascialpi.press@gmail.com.',
      errorSend:
        'Unable to send automatically right now. You can send your message directly using your email app below.',
      sendAnother: 'Send another message',
      openMailClient: 'Open in your email app',
    },
    it: {
      headlineTop: 'Vuoi collaborare, proporre un progetto,',
      headlineBold: 'o segnalare una storia?',
      subtitle: 'Scrivimi utilizzando il modulo qui accanto—sarò felice di leggerti.',
      nameLabel: 'Name & Surname',
      emailLabel: 'E-mail',
      messageLabel: 'Tell me more',
      requiredTag: '(obbligatorio)',
      submit: 'Invia',
      sending: 'Invio in corso...',
      sentTitle: 'Messaggio inviato!',
      sentBody:
        'Grazie per avermi scritto. Il tuo messaggio è stato inviato a rosariascialpi.press@gmail.com.',
      errorSend:
        'Invio automatico non riuscito al momento. Puoi inviare il messaggio direttamente tramite la tua app email qui sotto.',
      sendAnother: 'Invia un altro messaggio',
      openMailClient: 'Apri nella tua app email',
    },
  },
};

// Le 4 schede della sezione "HAVE A LOOK THROUGH MY PREVIOUS WORKS"
export const WORK_CATEGORIES: WorkCategory[] = [
  {
    id: 'investigative',
    url: 'https://www.iltaccoditalia.info/author/rosaria-scialpi/page/2/',
    label: {
      en: 'Investigative Reporting',
      it: 'Investigative Reporting',
    },
    image: workInvestigative,
    imageAlt: {
      en: 'Vintage typewriter with INVESTIGATION typed on paper',
      it: 'Macchina da scrivere d’epoca con foglio INVESTIGATION',
    },
  },
  {
    id: 'criticism',
    url: 'https://aracne-rivista.it/author/rosaria-scialpi/',
    label: {
      en: 'Criticism & Literary Inquiry',
      it: 'Criticism & Literary Inquiry',
    },
    image: workCriticism,
    imageAlt: {
      en: 'Book review broadsheet, eyeglasses, vintage camera and archival map',
      it: 'Inserto letterario, occhiali, fotocamera e mappa d’archivio',
    },
  },
  {
    id: 'blog',
    url: 'https://rosariascialpi.altervista.org/',
    label: {
      en: 'Blog',
      it: 'Blog',
    },
    image: workBlog,
    imageAlt: {
      en: 'Writer hands typing on a laptop beside notebooks on a desk',
      it: 'Mani che scrivono al portatile accanto ai taccuini',
    },
  },
  {
    id: 'substack',
    url: 'https://substack.com/@rosariascialpi',
    label: {
      en: 'My Substack',
      it: 'My Substack',
    },
    image: workSubstack,
    imageAlt: {
      en: 'Newsletter inbox displayed on a laptop screen',
      it: 'Newsletter visualizzata sullo schermo di un portatile',
    },
  },
];
