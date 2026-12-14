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
    await page.goto(base + '/categorie/carrosserie', { waitUntil: 'networkidle' });
    const pagination = page.getByRole('navigation', { name: 'Pagination du catalogue' });
    const productLinks = () => page.locator('.product-card h3').evaluateAll(headings =>
      headings.map(h => h.closest('a').getAttribute('href')));
    const firstPage = await productLinks();
    await pagination.getByText('Suivante').click();
    await page.waitForURL('**/categorie/carrosserie/page/2');
    await pagination.getByText('Précédente').waitFor();
    const secondPage = await productLinks();
    if (!secondPage.length || secondPage.some(href => firstPage.includes(href))) throw Error('Pagination repeated a product');
    await page.getByLabel('Trier les pièces').selectOption('nameAsc');
    await page.getByRole('button', { name: /Charger .* références de plus/ }).click();
    if ((await productLinks()).length <= firstPage.length) throw Error('Sorting restricted to one page');
    results.push({ name, flow: 'catalogue pagination / sort across pages', passed: true });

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
    await page.locator('main a[href="/checkout"]').click();
    await page.locator('input[name="vehicle"]').fill('MG ZS 2022 1.5L');
    await page.locator('input[name="city"]').fill('Fès');
    const preview = await page.locator('#quote-message').inputValue();
    const target = new URL(await page.getByRole('link', { name: 'Continuer sur WhatsApp', exact: true }).getAttribute('href'));
    if (target.hostname !== 'wa.me' || target.searchParams.get('text') !== preview ||
        !preview.includes('MG ZS 2022 1.5L') || !preview.includes('Fès') || !preview.includes('× 2') || !preview.includes('HPCS-')) {
      throw Error('Quote preview does not match the WhatsApp handoff');
    }
    await page.goto(base + '/panier', { waitUntil: 'networkidle' });
    if (!decodeURIComponent(await wa.getAttribute('href')).includes('× 2')) throw Error('Checkout erased the cart');
    results.push({ name, flow: 'checkout preview / WhatsApp handoff / cart retained', passed: true });
    if (name === 'desktop') {
      await page.getByRole('button', { name: 'Catégories', exact: true }).click();
      await page.locator('header button[aria-expanded=true] + div').getByRole('link', { name: 'Freinage', exact: true }).waitFor({ state: 'visible' });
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
    await page.getByRole('button', { name: 'Afficher les pièces' }).click();
    await page.waitForURL('**/vehicule?brand=mg');
    for (const [brand, model, year, engine, expected] of [
      ['chery', 'tiggo-4-pro', '2023', '1.5L', 'plaquettes-frein-avant-tiggo-4-pro'],
      ['chery', 'tiggo-2-pro', '2023', '1.5L', 'plaquettes-frein-avant-tiggo-2-pro'],
      ['great-wall', 'steed', '2014', '2.4L', 'hayon-arriere-great-wall-steed'],
      ['byd', 'song-plus', '2023', 'Hybride', 'filtre-huile-song'],
      ['byd', 'atto-3', '2023', 'Électrique', 'filtre-habitacle-atto-3'],
    ]) {
      const fields = page.locator('#vehicule select');
      await fields.nth(0).selectOption(brand);
      await fields.nth(1).selectOption(model);
      await fields.nth(2).selectOption(year);
      await fields.nth(3).selectOption(engine);
      await page.locator('#vehicule button[type=submit]').click();
      await page.waitForURL(url => url.searchParams.get('model') === model && url.searchParams.get('engine') === engine);
      await page.locator('.product-card a[href="/produit/' + expected + '"]').first().waitFor();
      if (brand === 'chery') {
        const links = await productLinks();
        await page.goto(base + '/vehicule?' + new URLSearchParams({brand, model, year, engine: '1.5L MPI'}));
        if (JSON.stringify(links) !== JSON.stringify(await productLinks())) throw Error('Legacy engine mismatch on ' + model);
      }
    }
    await page.goto(base + '/vehicule?brand=byd&model=song&year=2023');
    if ((await productLinks()).includes('/produit/filtre-huile-song')) throw Error('Song Plus matched the base Song');
    results.push({ name, flow: 'Tiggo, Steed, Song Plus and electric Atto 3 lookups', passed: true });
    for (const [query, path] of [
      ['Sinotruk SITRAK C7H', '/poids-lourds/sitrak'],
      ['filtre X3000', '/poids-lourds/shacman'],
      ['Aumark', '/poids-lourds/foton'],
      ['Sinotruk HOWO', '/poids-lourds/howo'],
      ['Dongfeng Captain 3500L', '/utilitaires/dongfeng-captain-3500'],
    ]) {
      const response = await page.goto(base + '/boutique?' + new URLSearchParams({ q: query }));
      if (!response.ok() || !await page.locator('main a[href="' + path + '"]').count()) throw Error('Missing guide for ' + query);
      if (!(await page.locator('meta[name=robots]').getAttribute('content')).includes('noindex')) throw Error('Indexable search result');
    }
    await page.goto(base + '/poids-lourds/sinotruk');
    await page.locator('main a[href="/poids-lourds/sitrak"]').click();
    await page.waitForURL('**/poids-lourds/sitrak');
    await page.locator('main details summary').first().click();
    const mirror = page.getByRole('link', { name: 'Rétroviseur SITRAK C7H', exact: true });
    const message = new URL(await mirror.getAttribute('href')).searchParams.get('text');
    if (!message.includes('Rétroviseur SITRAK C7H') || !message.includes('options électriques')) throw Error('Wrong C7H mirror enquiry');
    results.push({ name, flow: 'model-specific truck search and WhatsApp enquiry', passed: true });
    if (expectedLocalAnalytics.size) results.push({ name, expectedLocalOnlyWarning: 'Vercel analytics script unavailable outside Vercel deployment' });
    if (errors.length) throw Error(JSON.stringify(errors));
    results.push({ name, flow: 'navigation / checkout / VIN / vehicle selector / no browser errors', passed: true });
    await context.close();
  }
  for (const width of [320, 375, 768, 1024]) {
    const page = await browser.newPage({ viewport: { width, height: 900 }, reducedMotion: 'reduce' });
    for (const route of ['/', '/categorie/carrosserie', '/produit/plaquettes-frein-avant-zs', '/poids-lourds', '/poids-lourds/sitrak']) {
      await page.goto(base + route, { waitUntil: 'networkidle' });
      if (await page.evaluate(() => document.documentElement.scrollWidth > innerWidth)) throw Error(`Overflow ${width} ${route}`);
    }
    results.push({ width, flow: 'home / bodywork category / product / fleet responsive overflow checks', passed: true });
    await page.close();
  }
  fs.writeFileSync(out + '/results.json', JSON.stringify(results, null, 2));
  console.log(JSON.stringify(results, null, 2));
  await browser.close();
})().catch(e => { console.error(e); process.exit(1); });
