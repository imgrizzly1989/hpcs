// Check actual pre-rendered cards and their WhatsApp destinations after next build.
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";

const root = ".next/server/app/";
const read = path => readFileSync(root + path, "utf8");
const sitemap = read("sitemap.xml.body");
const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(match => match[1]);
assert.equal(new Set(urls).size, urls.length, "Duplicate sitemap URL");

for (const path of ["index", "contact", "faq", "a-propos"]) {
  const html = read(path + ".html");
  assert.ok(html.match(/<title>([^<]+)</)?.[1].length <= 60, path + " title");
  assert.ok(html.match(/name="description" content="([^"]+)"/)?.[1].length <= 160, path + " description");
  const canonical = new URL(html.match(/rel="canonical" href="([^"]+)"/)[1]);
  assert.equal(canonical.pathname, path === "index" ? "/" : "/" + path);
}

for (const file of readdirSync(root + "pieces").filter(f => f.endsWith(".html"))) {
  const cards = read("pieces/" + file).split("product-card ").slice(1);
  assert.ok(cards.length, file);
  const rear = file === "feu-arriere-maroc.html";
  if (rear) assert.ok(cards.length >= 12);
  for (const card of cards) {
    const name = card.match(/<h3[^>]*>([^<]+)</)[1].replaceAll("&#x27;", "'").replaceAll("&amp;", "&");
    if (rear) {
      assert.match(name, /^Feu arrière (gauche|droit) /);
      assert.match(card, /Véhicule : [^\n]*?\d{4}–\d{4}/);
    }
    if (file === "phares-maroc.html") assert.match(name, /^Phare avant /);
    const path = card.match(/href="(\/produit\/[^"]+)"/)[1];
    const ref = card.match(/Réf : (?:<!-- -->)?([^<]+)/)[1];
    const message = new URL(card.match(/href="(https:\/\/wa.me\/[^"]+)"/)[1].replaceAll("&#x27;", "'")).searchParams.get("text");
    assert.ok(message.includes(name) && message.includes(ref) && message.endsWith(path), path);
    assert.ok(read(path.slice(1) + ".html").includes(ref), path);
  }
  console.log(file, cards.length, "cards verified");
}

// Check public HTML, not Next's embedded component data. XML inclusion alone
// cannot prove that the catalogue can be navigated from the home page.
const paths = new Set(urls.map(url => new URL(url).pathname));
// Fleet guides must remain accessible from the hub with a matching visible
// hierarchy, structured breadcrumbs and a usable offline quote form.
const fleetPaths = [...paths].filter(path => path === "/poids-lourds" || path.startsWith("/poids-lourds/"));
const hub = read("poids-lourds.html");
const template = "/documents/devis-flotte-chinapal.xlsx";
assert.equal(readFileSync("public" + template).subarray(0, 2).toString(), "PK");
for (const path of fleetPaths) {
  const html = read(path.slice(1) + ".html");
  if (path !== "/poids-lourds") assert.ok(hub.includes(`href="${path}"`), "Missing truck guide " + path);
  assert.ok(html.includes(`href="${template}"`), "Missing quote form on " + path);
  assert.equal(new URL(html.match(/rel="canonical" href="([^"]+)"/)[1]).pathname, path);
  const crumbs = [...html.matchAll(/<script type="application\/ld\+json">([^<]+)<\/script>/g)]
    .map(([, json]) => JSON.parse(json)).find(data => data["@type"] === "BreadcrumbList");
  const expected = path === "/poids-lourds" ? ["/", path] : ["/", "/poids-lourds", path];
  assert.deepEqual(crumbs.itemListElement.map(item => new URL(item.item).pathname), expected);
  assert.ok(html.match(/name="description" content="([^"]+)"/)?.[1].length <= 160, path + " description");
}
console.log(fleetPaths.length, "fleet pages linked with breadcrumbs and quote forms");

const productPaths = [...paths].filter(path => path.startsWith("/produit/"));
// Next also caches HTML for 404s on disk after visiting a retired product.
// Compare the built routes with the sitemap, excluding those runtime responses.
const prerender = JSON.parse(readFileSync(".next/prerender-manifest.json", "utf8"));
const productRoutes = Object.keys(prerender.routes).filter(path => path.startsWith("/produit/"));
assert.ok(productPaths.length > 0, "Empty product sitemap");
assert.deepEqual(new Set(productRoutes), new Set(productPaths), "Product routes differ from sitemap");

// Verify the rendered illustration against the most specific matching filename.
// E.g. a right electric mirror must never use the plain right mirror image.
const partsDir = "/images/products/parts/";
const partFiles = readdirSync("public" + partsDir)
  .filter(file => file.endsWith(".webp"))
  .sort((a, b) => b.length - a.length);
const used = new Set();

const covers = [];
const headings = new Set();
const skuPaths = new Map();
const titles = new Set();
const descriptions = new Set();
for (const path of productPaths) {
  const html = read(path.slice(1) + ".html");
  const heading = html.match(/<h1\b[^>]*>([^<]+)<\/h1>/)?.[1];
  assert.ok(heading && !headings.has(heading), path + " missing or repeated heading");
  headings.add(heading);
  assert.doesNotMatch(path, /\/(?:bougies-allumage|kit-courroie-distribution|filtre-huile|filtre-air-moteur)-atto-3$/);
  const title = html.match(/<title>([^<]+)<\/title>/)?.[1];
  const desc = html.match(/name="description" content="([^"]+)"/)?.[1];
  assert.ok(title && !titles.has(title), path + " missing or repeated title");
  assert.ok(desc && !descriptions.has(desc), path + " missing or repeated description");
  assert.equal(desc.split("(").length, desc.split(")").length, path + " truncated engine");
  assert.doesNotMatch(desc, /\d\. Prix sur demande/, path);
  titles.add(title);
  descriptions.add(desc);
  assert.equal(new URL(html.match(/rel="canonical" href="([^"]+)"/)[1]).pathname, path);
  const product = [...html.matchAll(/<script type="application\/ld\+json">([^<]+)<\/script>/g)]
    .map(([, json]) => JSON.parse(json)).find(item => item["@type"] === "Product");
  assert.ok(product?.sku && !skuPaths.has(product.sku), path + " missing SKU or collision with " + skuPaths.get(product?.sku));
  skuPaths.set(product.sku, path);
  assert.ok(product.description?.includes(product.sku), path + " inconsistent product description");
  assert.doesNotMatch(product.description, /undefined|qualité OEM|type OEM|conforme aux spécifications constructeur/i);
  if (product.name.startsWith("Cache antibrouillard ")) {
    covers.push(path);
    assert.match(product.description, /pare-chocs.*clips/i, path);
    assert.doesNotMatch(product.description, /optique/i, path);
    assert.match(desc, /cache.*clips/i, path);
    for (const side of ["gauche", "droit"]) {
      const label = "Feu antibrouillard avant " + side;
      const lamp = html.match(new RegExp('href="(/produit/[^"]+)"[^>]*>' + label + '</a>'))?.[1];
      assert.ok(lamp && paths.has(lamp), path + " missing link to " + label);
      const expected = product.name.replace("Cache antibrouillard", label);
      assert.ok(read(lamp.slice(1) + ".html").includes('"name":"' + expected + '"'), lamp + " vehicle mismatch");
    }
  }
  const key = product.name.normalize("NFD").replace(/[\u0300-\u036f]/g, "")
    .toLowerCase().replace(/[^a-z0-9]+/g, "-");
  const file = partFiles.find(file => key.startsWith(file.slice(0, -5) + "-"));
  assert.ok(file, path + " has no matching part illustration");
  const image = partsDir + file;
  assert.equal(new URL(product.image[0]).pathname, image, path + " structured image");
  assert.ok(html.match(/<figure\b[^>]*>(.*?)<\/figure>/s)?.[1].includes('src="' + image + '"'), path + " gallery");
  used.add(file);
}

assert.ok(covers.length, "No fog-light covers checked");
// These audited pairs must keep two independently addressable references
// until supplier evidence confirms whether they can be consolidated.
for (const [a, b] of [
  ["HPCS-ECL-001", "HPCS-CRPH-001"],
  ["HPCS-ECL-009", "HPCS-CRPH-073"],
  ["HPCS-ECL-011", "HPCS-CRPH-225"],
  ["HPCS-ECL-012", "HPCS-CRPH-132"],
  ["HPCS-CAR-001", "HPCS-CRRT-014"],
]) {
  for (const [from, to] of [[a, b], [b, a]]) {
    const path = skuPaths.get(from);
    const other = skuPaths.get(to);
    assert.ok(path && other, "Missing product in " + [a, b].join(" / "));
    const html = read(path.slice(1) + ".html").split("product-card ")[0];
    const link = html.match(new RegExp('href="' + other + '"[^>]*>([^<]+)</a>'))?.[1];
    assert.ok(link?.includes(to), path + " missing comparison with " + to);
  }
}

for (const [model, focus] of [["3400", /code moteur/i], ["3500", /3500L.*empattement/is]]) {
  const path = "/utilitaires/dongfeng-captain-" + model;
  const html = read(path.slice(1) + ".html");
  assert.equal(new URL(html.match(/rel="canonical" href="([^"]+)"/)[1]).pathname, path);
  assert.match(html.match(/<main[^>]*>(.*?)<\/main>/s)[1], focus, path);
  assert.ok(html.includes('href="/poids-lourds/dongfeng"'), path);
}
console.log(covers.length, "cover guides, five comparison pairs and both Captain guides verified");
assert.equal(used.size, partFiles.length, "Unused part illustration");
console.log(productPaths.length, "product galleries verified against", used.size, "illustrations");

const reachable = new Set(["/"]);
let level = ["/"];
for (let step = 1; step <= 3; step++) {
  const next = [];
  for (const path of level) {
    // These landing pages are dynamic. Require a path via the static catalogue.
    if (["/boutique", "/vehicule", "/verification-vin"].includes(path)) continue;
    const html = read((path === "/" ? "index" : path.slice(1)) + ".html");
    for (const [, href] of html.matchAll(/<a\b[^>]*?\bhref="(\/[^"?#]*)"/g)) {
      if (!paths.has(href) || reachable.has(href)) continue;
      reachable.add(href);
      next.push(href);
    }
  }
  level = next;
}
const unreachable = productPaths.filter(path => !reachable.has(path));
assert.equal(unreachable.length, 0, "No path in three links: " + unreachable.slice(0, 10).join(", "));
console.log(productPaths.length, "products with unique metadata and SKU, reachable in at most three links");
