// Install Playwright separately; BASE_URL supports local or deployed smoke tests.
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || 'playwright');
const fs = require('fs');
(async () => {
  const browser = await chromium.launch({ headless: true, executablePath: process.env.CHROME_PATH || undefined, args: ['--no-sandbox'] });
  const base = process.env.BASE_URL || 'http://127.0.0.1:3000';
  const out = process.env.SCREENSHOT_DIR || '/home/pc/.hermes/cache/scratch/chinapal-design';
  fs.mkdirSync(out, { recursive: true });
  const results = [];
  for (const [name, width, height] of [['desktop', 1440, 1000], ['mobile', 390, 844]]) {
    const context = await browser.newContext({ viewport: { width, height }, reducedMotion: 'reduce' });
    const page = await context.newPage();
    const errors = [];
    page.on('pageerror', e => errors.push(e.message));
    const expectedLocalAnalytics = new Set();
    page.on('response', r => {
      if (r.status() < 400) return;
      const url = new URL(r.url());
      if (r.status() === 404 && ['127.0.0.1', 'localhost'].includes(url.hostname) && url.pathname === '/_vercel/insights/script.js') {
        expectedLocalAnalytics.add(r.url()); // Vercel serves this endpoint only on deployments.
      } else errors.push(r.status() + ' ' + r.url());
    });
    for (const [route, slug] of [['/', 'home'], ['/categorie/freinage', 'category'], ['/produit/plaquettes-frein-avant-zs', 'product'], ['/panier', 'quote']]) {
      const response = await page.goto(base + route, { waitUntil: 'networkidle' });
      await page.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 700) { window.scrollTo(0, y); await new Promise(r => setTimeout(r, 70)); } window.scrollTo(0, 0); });
      await page.waitForTimeout(300);
      await page.screenshot({ path: `${out}/${name}-${slug}.png`, fullPage: true });
      if (slug === 'home') await page.screenshot({ path: `${out}/${name}-hero.png` });
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth > innerWidth);
      const text = await page.locator('main').innerText();
      if (/\d+[.,]?\d*\s*(MAD|DH|€)/i.test(text)) throw Error('Numeric price leaked');
      if (response.status() !== 200 || overflow) throw Error('Route/overflow ' + name + ' ' + route);
      results.push({ name, route, status: response.status(), overflow });
    }
    await page.goto(base + '/categorie/freinage', { waitUntil: 'networkidle' });
    await page.getByRole('button', { name: 'Ajouter au devis', exact: true }).first().click();
    await page.goto(base + '/panier', { waitUntil: 'networkidle' });
    await page.getByRole('heading', { name: 'Envoyer ma demande' }).waitFor();
    const wa = page.locator('a[href*="wa.me"]').filter({ hasText: 'Envoyer ma demande sur WhatsApp' });
    if (!decodeURIComponent(await wa.getAttribute('href')).includes('HPCS-')) throw Error('Missing reference');
    await page.getByRole('button', { name: '+', exact: true }).click();
    await page.reload({ waitUntil: 'networkidle' });
    if (!decodeURIComponent(await wa.getAttribute('href')).includes('× 2')) throw Error('Quantity did not persist');
    await page.screenshot({ path: `${out}/${name}-quote-filled.png`, fullPage: true });
    if (await page.evaluate(() => document.documentElement.scrollWidth > innerWidth)) throw Error('Quote overflow');
    results.push({ name, flow: 'add / quantity / persistence / encoded WhatsApp', passed: true });
    if (name === 'desktop') {
      await page.getByRole('button', { name: 'Catégories', exact: true }).click();
      await page.locator('header').getByRole('link', { name: 'Freinage', exact: true }).waitFor({ state: 'visible' });
    } else {
      await page.getByRole('button', { name: 'Menu', exact: true }).click();
      await page.getByRole('link', { name: 'Choisir ma voiture', exact: true }).last().waitFor({ state: 'visible' });
    }
    for (const route of ['/checkout', '/verification-vin']) {
      const response = await page.goto(base + route, { waitUntil: 'networkidle' });
      if (response.status() !== 200) throw Error(route);
    }
    await page.goto(base, { waitUntil: 'networkidle' });
    await page.locator('#vehicule select').first().selectOption('mg');
    await page.getByRole('button', { name: 'Rechercher les pièces compatibles' }).click();
    await page.waitForURL('**/vehicule?brand=mg');
    if (expectedLocalAnalytics.size) results.push({ name, expectedLocalOnlyWarning: 'Vercel analytics script unavailable outside Vercel deployment' });
    if (errors.length) throw Error(JSON.stringify(errors));
    results.push({ name, flow: 'navigation / checkout / VIN / vehicle selector / no browser errors', passed: true });
    await context.close();
  }
  for (const width of [320, 375, 768, 1024]) {
    const page = await browser.newPage({ viewport: { width, height: 900 }, reducedMotion: 'reduce' });
    for (const route of ['/', '/categorie/carrosserie', '/produit/plaquettes-frein-avant-zs']) {
      await page.goto(base + route, { waitUntil: 'networkidle' });
      if (await page.evaluate(() => document.documentElement.scrollWidth > innerWidth)) throw Error(`Overflow ${width} ${route}`);
    }
    results.push({ width, flow: 'home / bodywork category / product responsive overflow checks', passed: true });
    await page.close();
  }
  fs.writeFileSync(out + '/results.json', JSON.stringify(results, null, 2));
  console.log(JSON.stringify(results, null, 2));
  await browser.close();
})().catch(e => { console.error(e); process.exit(1); });
