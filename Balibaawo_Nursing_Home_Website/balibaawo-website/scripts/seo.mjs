import {readFile,writeFile} from 'node:fs/promises';
import {routes} from '../src/lib/site.js';
import {loadEnv} from 'vite';
const env={...loadEnv('production',process.cwd(),''),...process.env};
const url=env.VITE_SITE_URL?.replace(/\/$/,'');
const esc=s=>s.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;');
const approved=env.SITE_INDEXING_APPROVED==='true' && /^https:\/\/[^/]+$/.test(url||'');
const template=await readFile('dist/index.html','utf8');
for(const route of routes){let html=template.replace(/<title>.*?<\/title>/,`<title>${esc(route.title)}</title>`).replace(/<meta name="description" content="[^"]*"\s*\/?\s*>/,`<meta name="description" content="${esc(route.description)}"/>`).replace(/<meta name="robots" content="[^"]*"\s*\/?\s*>/,`<meta name="robots" content="${approved?'index,follow':'noindex,nofollow'}"/>`);if(approved)html=html.replace('</head>',`<link rel="canonical" href="${esc(url+route.path)}"/></head>`);await writeFile(`dist/${route.path==='/'?'index':route.path.slice(1)}.html`,html);}
await writeFile('dist/robots.txt',approved?`User-agent: *\nAllow: /\nSitemap: ${url}/sitemap.xml\n`:'User-agent: *\nDisallow: /\n');
if(approved)await writeFile('dist/sitemap.xml',`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${routes.map(r=>`<url><loc>${esc(url+r.path)}</loc></url>`).join('')}</urlset>`);
