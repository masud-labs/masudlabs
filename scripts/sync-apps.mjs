import fs from "node:fs";
import path from "node:path";

const root = path.resolve(process.argv[2] || "site");
const appsPath = path.join(root, "assets", "apps.json");
const apps = JSON.parse(fs.readFileSync(appsPath, "utf8"));

if (!Array.isArray(apps)) throw new Error("assets/apps.json must contain an array.");
const slugs = new Set();
for (const app of apps) {
  for (const key of ["id", "slug", "name", "shortDescription", "category", "platform", "status", "iconKey"]) {
    if (typeof app[key] !== "string" || !app[key].trim()) throw new Error(`App is missing required string: ${key}`);
  }
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(app.slug)) throw new Error(`Invalid app slug: ${app.slug}`);
  if (slugs.has(app.slug)) throw new Error(`Duplicate app slug: ${app.slug}`);
  slugs.add(app.slug);
}

const json = JSON.stringify(apps);
fs.writeFileSync(path.join(root, "assets", "data.js"), `window.APPS_DATA = ${json};\\n`);

const baseUrls = [
  ["/", "1.0"], ["/apps/", "0.9"], ["/about/", "0.7"], ["/contact/", "0.7"],
  ["/legal/", "0.7"], ["/privacy-policy/", "0.7"], ["/terms-of-service/", "0.7"],
  ["/data-deletion/", "0.7"], ["/mmusic_privacy/", "0.7"]
];
const urls = [...baseUrls];
const shell = (title, description, canonical) => `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="description" content="${escapeHtml(description)}">
<meta property="og:title" content="${escapeHtml(title)}">
<meta property="og:description" content="${escapeHtml(description)}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Masud Labs">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#060913">
<title>${escapeHtml(title)}</title>
<link rel="canonical" href="https://masudlabs.de5.net${canonical}">
<link rel="icon" type="image/svg+xml" href="/favicon.svg">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@500;600;700;800&display=swap" rel="stylesheet">
<link rel="stylesheet" href="/assets/style.css">
<script>try{if(localStorage.getItem('masudlabs-theme')==='light')document.documentElement.classList.add('light')}catch(e){}</script>
</head>
<body><div id="app"><main class="wrap page"><p>Loading Masud Labs…</p></main></div>
<script src="/assets/data.js"></script><script src="/assets/app.js"></script>
</body></html>
`;
function escapeHtml(value) { return String(value ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c])); }

for (const app of apps) {
  const base = `/apps/${app.slug}/`;
  const pages = [
    ["", app.name + " — Masud Labs", app.shortDescription, base],
    ["privacy-policy/", "Privacy Policy — " + app.name + " | Masud Labs", "Privacy Policy and data handling disclosures for " + app.name + " by Masud Labs.", base + "privacy-policy/"],
    ["terms-of-service/", "Terms of Service — " + app.name + " | Masud Labs", "Terms of Service for " + app.name + " by Masud Labs.", base + "terms-of-service/"],
    ["data-deletion/", "Data Deletion — " + app.name + " | Masud Labs", "Instructions for requesting account and data deletion for " + app.name + " by Masud Labs.", base + "data-deletion/"]
  ];
  for (const [suffix, title, description, canonical] of pages) {
    const dir = path.join(root, "apps", app.slug, suffix);
    fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(path.join(dir, "index.html"), shell(title, description, canonical));
    urls.push([canonical, "0.7"]);
  }
}
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\\n${urls.map(([url, priority]) => `  <url><loc>https://masudlabs.de5.net${url}</loc><changefreq>weekly</changefreq><priority>${priority}</priority></url>`).join("\\n")}\\n</urlset>\\n`;
fs.writeFileSync(path.join(root, "sitemap.xml"), sitemap);
console.log(`Generated app data, ${apps.length * 4} app pages, and sitemap from assets/apps.json.`);
