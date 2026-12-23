/* Schreibt die drei fertigen HTML-Seiten: Inhalt ist ohne JavaScript lesbar,
   React übernimmt danach im Browser. */
import fs from 'node:fs';
import { render, content } from '../.ssr/entry-server.js';

const manifest = JSON.parse(fs.readFileSync('dist/.vite/manifest.json', 'utf8'));
const entry = manifest['src/entry-client.tsx'];
const asset = (name, ext) => 'assets/' + fs.readdirSync('dist/assets').find((f) => f.startsWith(name) && f.endsWith(ext));
const font = asset('archivo', '.woff2');
const tags = [
  // Schrift vorladen. Beim Öffnen per Doppelklick (file:) lehnt der Browser das ab, darum die Abfrage.
  `<script>location.protocol==="file:"||document.head.insertAdjacentHTML("beforeend",'<link rel="preload" href="./${font}" as="font" type="font/woff2" crossorigin>')</script>`,
  `<link rel="stylesheet" href="./${asset('', '.css')}">`,
  `<script src="./${entry.file}" defer></script>`,
].join('\n');
const [bgLight, bgDark] = [...fs.readFileSync('src/palette.css', 'utf8').matchAll(/--bg: (#\w+)/g)].map((m) => m[1]);
const head = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;');

const pages = [];
for (const [file, page] of [['index', 'home'], ['impressum', 'imprint'], ['datenschutz', 'privacy']]) {
  const [title, description] = content.de.meta[page];
  const html = fs.readFileSync(`${file}.html`, 'utf8')
    .replace(/<script type="module"[^>]*><\/script>/, tags)
    .replace(/<title>.*?<\/title>/, `<title>${head(title)}</title>\n<meta name="description" content="${head(description)}">`)
    .replace('%BG-LIGHT%', bgLight).replace('%BG-DARK%', bgDark)
    .replace('<!--app-->', () => render(page));
  pages.push([file, html]);
}

// Solange Platzhalter übrig sind, sollen Suchmaschinen die Seite nicht aufnehmen.
const todos = new Set(pages.flatMap(([, html]) => html.match(/\[TODO: [^\]]+\]/g) ?? []));
for (const [file, html] of pages) {
  const noindex = todos.size && !html.includes('name="robots"') ? '<meta name="robots" content="noindex">\n</head>' : '</head>';
  fs.writeFileSync(`dist/${file}.html`, html.replace('</head>', noindex));
}
fs.rmSync('dist/.vite', { recursive: true });
fs.rmSync('.ssr', { recursive: true });
console.log('dist/: index.html, impressum.html, datenschutz.html');
if (todos.size) console.log(`Suchmaschinen gesperrt (noindex), noch ${todos.size} Platzhalter:\n  ${[...todos].join('\n  ')}`);