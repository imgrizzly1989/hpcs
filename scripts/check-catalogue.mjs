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

// Verify the rendered illustration against the most specific matching filename.
// E.g. a right electric mirror must never use the plain right mirror image.
const partsDir = "/images/products/parts/";
const partFiles = readdirSync("public" + partsDir)
  .filter(file => file.endsWith(".webp"))
  .sort((a, b) => b.length - a.length);
const used = new Set();
const productPages = urls.map(url => new URL(url).pathname).filter(path => path.startsWith("/produit/"));
for (const path of productPages) {
  const html = read(path.slice(1) + ".html");
  const product = [...html.matchAll(/<script type="application\/ld\+json">([^<]+)<\/script>/g)]
    .map(match => JSON.parse(match[1]))
    .find(data => data["@type"] === "Product");
  assert.ok(product, path + " missing Product data");
  const key = product.name.normalize("NFD").replace(/[\u0300-\u036f]/g, "")
    .toLowerCase().replace(/[^a-z0-9]+/g, "-");
  const file = partFiles.find(file => key.startsWith(file.slice(0, -5) + "-"));
  assert.ok(file, path + " has no matching part illustration");
  const image = partsDir + file;
  assert.equal(new URL(product.image[0]).pathname, image, path + " structured image");
  assert.ok(html.match(/<figure\b[^>]*>(.*?)<\/figure>/s)?.[1].includes('src="' + image + '"'), path + " gallery");
  used.add(file);
}
assert.equal(used.size, partFiles.length, "Unused part illustration");
console.log(productPages.length, "product galleries verified against", used.size, "illustrations");
