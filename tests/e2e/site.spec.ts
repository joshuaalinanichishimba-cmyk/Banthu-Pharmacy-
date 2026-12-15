import { expect, test, type Page } from '@playwright/test';

const ROUTES = ['/', '/about', '/products', '/services', '/smart-care', '/institutional-supply', '/supplier-enquiries', '/branches', '/community', '/faq', '/contact', '/privacy', '/terms'];

function watchErrors(page: Page) {
  const errors: string[] = [];
  page.on('pageerror', (e) => errors.push(e.message));
  page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
  return errors;
}

test.describe('every page', () => {
  for (const path of ROUTES) {
    test(`renders ${path} without errors or overflow`, async ({ page }) => {
      const errors = watchErrors(page);
      const res = await page.goto(path);
      expect(res?.status()).toBe(200);
      await expect(page.locator('h1')).toHaveCount(1);
      await expect(page.locator('h1')).toBeVisible();
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
      await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', new RegExp(`${path === '/' ? '/$' : `${path}$`}`));
      expect(await page.title()).toContain('Bantu Pharmacy');
      const broken = await page.evaluate(async () => { const imgs = [...document.images]; await Promise.all(imgs.map((i) => (i.loading === 'lazy' ? (i.loading = 'eager', i.decode().catch(() => null)) : i.decode().catch(() => null)))); return imgs.filter((i) => i.complete && i.naturalWidth === 0).map((i) => i.src); });
      expect(broken).toEqual([]);
      expect(errors).toEqual([]);
    });
  }
  test('unknown route shows a helpful 404 marked noindex', async ({ page }) => {
    await page.goto('/this-page-does-not-exist');
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(/couldn.t find that page/i);
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'noindex');
    await expect(page.getByRole('link', { name: 'Find a branch' }).first()).toBeVisible();
  });
});

test('home page leads with the official slogan', async ({ page }) => {
  await page.goto('/');
  const h1 = page.locator('h1');
  await expect(h1).toContainText('To Live');
  await expect(h1).toContainText('Better');
  await expect(h1).toContainText('Bantu Pharmacy Limited');
  await expect(page.getByText('99 reviews').first()).toBeVisible();
});

test('site search tolerates misspellings and navigates', async ({ page, isMobile }) => {
  await page.goto('/');
  if (isMobile) await page.getByRole('button', { name: 'Search the website' }).click();
  else await page.keyboard.press('/');
  const box = page.getByRole('combobox', { name: 'Search the website' });
  await expect(box).toBeFocused();
  await box.fill('vetrinary');
  await expect(page.getByRole('option').first()).toContainText(/Agro-veterinary/i);
  await box.press('Enter');
  await expect(page).toHaveURL(/\/products\?category=agro/);
  await page.getByRole('button', { name: 'Search the website' }).click();
  await page.getByRole('combobox', { name: 'Search the website' }).fill('zzqx');
  await expect(page.getByText(/No results for/)).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(page.getByRole('combobox', { name: 'Search the website' })).toBeHidden();
});

test('product enquiry composer validates and prepares an email', async ({ page }) => {
  await page.goto('/products');
  await page.getByRole('button', { name: 'Enquire about this category' }).first().click();
  const dialog = page.getByRole('dialog', { name: 'Ask about a product' });
  await expect(dialog).toBeVisible();
  await dialog.getByRole('button', { name: 'Copy message' }).click();
  await expect(dialog.getByText('Describe the product you are looking for.')).toBeVisible();
  await dialog.getByLabel(/Product name or description/).fill('Paracetamol 500mg');
  await dialog.getByLabel('Your name').fill('Test Customer');
  await dialog.getByLabel(/Email or phone for our reply/).fill('test@example.com');
  await expect(dialog.locator('.preview')).toContainText('Category: Pharmaceuticals');
  const href = await dialog.getByRole('link', { name: 'Open in email' }).getAttribute('href');
  expect(href).toMatch(/^mailto:bantupharmacy@gmail\.com\?subject=Product%20enquiry/);
  expect(decodeURIComponent(href!)).toContain('Paracetamol 500mg');
  await page.keyboard.press('Escape');
  await expect(dialog).toBeHidden();
});

test('product filters and empty state', async ({ page }) => {
  await page.goto('/products');
  await page.getByRole('button', { name: 'Surgical products' }).click();
  await expect(page).toHaveURL(/category=surgical/);
  await expect(page.locator('.product-block')).toHaveCount(1);
  await page.getByRole('button', { name: 'All', exact: true }).click();
  await page.getByPlaceholder(/Search, e.g./).fill('lotion');
  await expect(page.locator('.product-block h2')).toHaveText(['Cosmetics & personal care']);
  await page.getByPlaceholder(/Search, e.g./).fill('helicopter');
  await expect(page.getByText('No matching categories.')).toBeVisible();
});

test('institutional quotation: validation, items and honest review step', async ({ page }) => {
  await page.goto('/institutional-supply');
  await page.getByRole('button', { name: 'Review quotation request' }).click();
  await expect(page.getByRole('alert')).toContainText('Enter the organisation name.');
  await page.getByLabel(/Organisation name/).fill('Test Clinic');
  await page.getByLabel(/Contact person/).fill('Dr Test');
  await page.getByLabel(/^Telephone/).fill('+260 97 000 0000');
  await page.getByLabel(/^Email/).fill('not-an-email');
  await page.locator('#item-1-description').fill('Surgical gloves, medium');
  await page.locator('#item-1-quantity').fill('50');
  await page.getByRole('button', { name: 'Add another item' }).click();
  await page.locator('#item-2-description').fill('Gauze swabs');
  await page.locator('#item-2-quantity').fill('abc');
  await expect(page.locator('#item-2-quantity')).toHaveValue('');
  await page.locator('#item-2-quantity').fill('20');
  await page.getByLabel(/Delivery town or location/).fill('Kitwe');
  await page.getByRole('button', { name: 'Review quotation request' }).click();
  await expect(page.getByRole('alert')).toContainText('valid email');
  await page.getByLabel(/^Email/).fill('clinic@example.com');
  await page.getByRole('button', { name: 'Review quotation request' }).click();
  await expect(page.getByRole('heading', { name: 'Review your request' })).toBeVisible();
  await expect(page.locator('.summary table tbody tr')).toHaveCount(2);
  await expect(page.getByText(/No quotation has been issued/)).toBeVisible();
  await expect(page.getByText(/received/i)).toHaveCount(0);
  const href = await page.getByRole('link', { name: /Open in my email app/ }).getAttribute('href');
  expect(decodeURIComponent(href!)).toContain('2. Gauze swabs | Pack size: Not specified | Quantity: 20');
  await page.getByRole('button', { name: 'Edit details' }).click();
  await expect(page.getByLabel(/Organisation name/)).toHaveValue('Test Clinic');
});

test('supplier introduction is prepared only after validation', async ({ page }) => {
  await page.goto('/supplier-enquiries');
  await page.getByRole('button', { name: 'Preview introduction' }).click();
  await expect(page.getByText('Enter your company name.')).toBeVisible();
  await page.getByLabel(/Company name/).fill('Acme Pharma');
  await page.getByLabel(/Contact person/).fill('A. Person');
  await page.getByLabel(/Business email/).fill('sales@acme.example');
  await page.getByLabel('Pharmaceuticals').check();
  await page.getByLabel(/Products you supply/).fill('Generic antibiotics and analgesics');
  await page.getByRole('button', { name: 'Preview introduction' }).click();
  await expect(page.locator('.preview')).toContainText('Product categories: Pharmaceuticals');
});

test('FAQ accordion works with the keyboard and search', async ({ page }) => {
  await page.goto('/faq');
  const q = page.getByRole('button', { name: 'What is Smart Care?' });
  await q.focus();
  await page.keyboard.press('Enter');
  await expect(q).toHaveAttribute('aria-expanded', 'true');
  await expect(page.getByRole('region', { name: 'What is Smart Care?' })).toContainText('+260 975 447 770');
  await page.keyboard.press('Space');
  await expect(q).toHaveAttribute('aria-expanded', 'false');
  await page.getByPlaceholder('Search questions').fill('suppliers');
  await expect(page.locator('.faq-item')).toHaveCount(1);
});

test.describe('opening status uses Africa/Lusaka time and published hours', () => {
  test('open on a weekday morning', async ({ page }) => {
    await page.clock.setFixedTime(new Date('2026-12-14T08:30:00Z')); // Monday 10:30 in Kitwe
    await page.goto('/branches');
    await expect(page.locator('#shop-5 .status')).toHaveText(/Open now · closes at 18:00/);
    await expect(page.locator('#shop-5 tr.today th')).toHaveText(/Monday – Friday/);
    await expect(page.locator('#shop-1 .status')).toHaveCount(0);
  });
  test('closed on Sunday afternoon with next opening', async ({ page }) => {
    await page.clock.setFixedTime(new Date('2026-12-13T12:00:00Z')); // Sunday 14:00
    await page.goto('/branches');
    await expect(page.locator('#shop-5 .status')).toHaveText(/Closed now · opens tomorrow at 08:00/);
  });
  test('public holiday does not claim open or closed', async ({ page }) => {
    await page.clock.setFixedTime(new Date('2026-10-24T09:00:00Z')); // Independence Day
    await page.goto('/branches');
    await expect(page.locator('#shop-5 .status')).toHaveText(/Independence Day.*hours may differ/);
  });
});

test('mobile menu opens, traps focus start and closes with Escape', async ({ page, isMobile }) => {
  test.skip(!isMobile, 'mobile only');
  await page.goto('/');
  const toggle = page.getByRole('button', { name: 'Open menu' });
  await toggle.click();
  await expect(page.getByRole('dialog', { name: 'Menu' })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Close menu' })).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(page.getByRole('dialog', { name: 'Menu' })).toBeHidden();
  await expect(toggle).toBeFocused();
  await expect(page.getByRole('navigation', { name: 'Quick contact' })).toBeVisible();
});

test('Google rating never blocks the page when an endpoint fails', async ({ page }) => {
  await page.route(/googleapis|bantu-google-rating/, (r) => r.abort());
  await page.goto('/');
  await expect(page.getByRole('heading', { name: 'What customers say on Google.' })).toBeVisible();
  await expect(page.getByRole('link', { name: /Write a review/ })).toHaveAttribute('href', /writereview\?placeid=/);
});

test('no third-party requests on page load', async ({ page }) => {
  const external: string[] = [];
  page.on('request', (r) => { const u = new URL(r.url()); if (!['127.0.0.1', 'localhost'].includes(u.hostname) && !u.protocol.startsWith('data')) external.push(u.hostname); });
  await page.goto('/');
  await page.waitForLoadState('networkidle');
  expect(external).toEqual([]);
});

test('content stays visible with reduced motion', async ({ browser }) => {
  const ctx = await browser.newContext({ reducedMotion: 'reduce' });
  const page = await ctx.newPage();
  await page.goto('/');
  await page.locator('.closing').scrollIntoViewIfNeeded();
  await expect(page.locator('.closing-slogan')).toBeVisible();
  expect(await page.locator('.reveal').count()).toBe(0);
  await ctx.close();
});
