# Șofran de Bucovina — site de prezentare

Site static multipagină (HTML + CSS + JavaScript, fără framework și fără pași de build) pentru afacerea **Șofran de Bucovina** — cultivarea și comercializarea șofranului Crocus sativus în Bucovina.

## Pagini

| Fișier | Pagina |
|---|---|
| `index.html` | Acasă — hero, valori, reportaj video YouTube, produse, poveste, galerie, CTA |
| `despre-noi.html` | Povestea afacerii (2019, Belgia, aclimatizare, filosofie naturală) |
| `produse.html` | Fire de șofran, bulbi de Crocus sativus, consultanță — comandă pe WhatsApp |
| `beneficii-utilizari.html` | Beneficii, mod de folosire, preparate, ghid de autenticitate |
| `galerie.html` | Galerie foto cu lightbox |
| `contact.html` | Date de contact + formular care deschide mesajul în WhatsApp |

## Cum publici site-ul

Site-ul este 100% static — orice hosting funcționează:

- **cPanel / hosting clasic:** urcă tot conținutul repository-ului (fără `README.md`) în folderul `public_html`.
- **Netlify / Vercel / Cloudflare Pages:** conectează repository-ul; nu e nevoie de nicio comandă de build (publish directory = rădăcina).
- **GitHub Pages:** Settings → Pages → Deploy from branch → alege branch-ul și folderul `/ (root)`.

## Personalizare rapidă

- **Telefon / WhatsApp:** numărul `0743 737 289` (internațional `40743737289`) apare în linkurile `wa.me` și `tel:` din toate paginile și în `assets/js/main.js` (variabila `WHATSAPP`).
- **Culori:** definite ca variabile CSS în `assets/css/style.css` (`:root`), preluate din logo.
- **Poze:** în `assets/img/` (variante mari) și `assets/img/thumb/` (miniaturi pentru grile).
- **Video:** ID-ul clipului YouTube este setat în `index.html` pe butonul `.video-facade` (`data-video="Yohh4tP50Qw"`).
- **Domeniu:** linkurile canonice, `og:url`, `sitemap.xml` și `robots.txt` presupun domeniul `https://sofrandebucovina.ro/`. Dacă publici pe alt domeniu, înlocuiește-l în toate fișierele HTML + `sitemap.xml` + `robots.txt` (căutare/înlocuire globală).

## Structură

```
├── index.html, despre-noi.html, produse.html,
│   beneficii-utilizari.html, galerie.html, contact.html
├── assets/
│   ├── css/style.css        # design system + stiluri
│   ├── js/main.js           # meniu, animații, lightbox, formular WhatsApp
│   └── img/                 # poze WebP, logo SVG (color + alb), favicon, og-cover
├── sitemap.xml
└── robots.txt
```
