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
