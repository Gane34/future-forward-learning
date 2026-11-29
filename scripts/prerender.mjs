// Writes static HTML for the public pages so search engines and link
// previews (WhatsApp, Facebook) see real text instead of an empty <div id="root">.
//
// Runs after `vite build` (client) and `vite build --ssr` (dist-ssr/entry-server.js).
// Output:
//   dist/index.html            prerendered home page
//   dist/prerendered/<page>.html  other public pages (.htaccess / vercel.json route to them)
//   dist/200.html              empty app shell, the fallback for every other URL
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');
const ssrEntry = path.join(root, 'dist-ssr', 'entry-server.js');

// Some modules (e.g. the Supabase client) touch localStorage at import time.
const memoryStorage = () => {
  const m = new Map();
  return {
    getItem: (k) => (m.has(k) ? m.get(k) : null),
    setItem: (k, v) => m.set(k, String(v)),
    removeItem: (k) => m.delete(k),
    clear: () => m.clear(),
    key: (i) => [...m.keys()][i] ?? null,
    get length() { return m.size; },
  };
};
globalThis.localStorage ??= memoryStorage();
globalThis.sessionStorage ??= memoryStorage();

const { render, PRERENDER_ROUTES } = await import(pathToFileURL(ssrEntry).href);

const shell = fs.readFileSync(path.join(dist, 'index.html'), 'utf8')
  // Pages live at different depths, so asset URLs must be root-absolute.
  .replace(/(src|href)="\.\//g, '$1="/');

fs.writeFileSync(path.join(dist, '200.html'), shell);

// Tags react-helmet-async emits per page; drop the template's copies so each
// prerendered page has exactly one title, description, canonical, etc.
const stripHelmetDuplicates = (html) => html
  .replace(/<title>[\s\S]*?<\/title>\s*/, '')
  .replace(/<meta\s+name="(title|description|keywords|author|robots|googlebot)"[\s\S]*?\/>\s*/g, '')
  .replace(/<meta\s+(property|name)="(og|twitter):[\s\S]*?\/>\s*/g, '')
  .replace(/<link\s+rel="canonical"[\s\S]*?\/>\s*/g, '')
  .replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>\s*/g, '');

fs.mkdirSync(path.join(dist, 'prerendered'), { recursive: true });

let failed = 0;
for (const route of PRERENDER_ROUTES) {
  try {
    const { html, head } = render(route);
    const page = (head ? stripHelmetDuplicates(shell) : shell)
      .replace('</head>', `${head}\n</head>`)
      .replace('<div id="root"></div>', `<div id="root">${html}</div>`);
    const out = route === '/'
      ? path.join(dist, 'index.html')
      : path.join(dist, 'prerendered', `${route.slice(1)}.html`);
    fs.writeFileSync(out, page);
    console.log(`prerendered ${route.padEnd(24)} ${(page.length / 1024).toFixed(0)} KB`);
  } catch (err) {
    failed++;
    console.error(`FAILED ${route}:`, err);
  }
}

fs.rmSync(path.join(root, 'dist-ssr'), { recursive: true, force: true });
if (failed) process.exit(1);
