import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.route('https://open.spotify.com/embed/iframe-api/v1', (route) => route.abort());
  await page.route('https://open.spotify.com/embed/playlist/**', (route) =>
    route.fulfill({
      contentType: 'text/html',
      body: '<!doctype html><html lang="de"><title>Spotify-Player</title></html>',
    }),
  );
});

async function expectNoViolations(page) {
  const { violations } = await new AxeBuilder({ page })
    .options({
      runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'] },
      rules: { 'target-size': { enabled: true } },
    })
    .analyze();

  const details = violations.map(
    ({ id, impact, help, helpUrl, nodes }) =>
      `${id} (${impact}): ${help} (${helpUrl})\n` +
      nodes
        .map(
          ({ target, html, failureSummary }) => `${target.join(' > ')}\n${html}\n${failureSummary}`,
        )
        .join('\n'),
  );
  expect(details, details.join('\n\n')).toEqual([]);
}

test('Startseite erfüllt die automatisiert prüfbaren axe-Regeln', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  await expectNoViolations(page);
});

test('Skip-Link setzt den Tastaturfokus auf den Hauptinhalt', async ({ page }) => {
  await page.goto('/');
  await page.keyboard.press('Tab');
  const skip = page.getByRole('link', { name: 'Zum Inhalt', exact: true });
  await expect(skip).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page.getByRole('main')).toBeFocused();
});

test('Mobile Hauptnavigation erreicht beide Bereiche per Tastatur', async ({ isMobile, page }) => {
  test.skip(!isMobile, 'Diese Interaktion wird im mobilen Viewport geprüft.');
  const navigation = page.getByRole('navigation', { name: 'Hauptnavigation' });

  for (const [label, fragment, region, tabCount] of [
    ['Events', '#events', /Nächste Events/, 3],
    ['Impressionen', '#impressionen', /So war’s/, 4],
  ]) {
    await page.goto('/');
    for (let step = 0; step < tabCount; step += 1) await page.keyboard.press('Tab');
    await expect(navigation.getByRole('link', { name: label })).toBeFocused();
    await page.keyboard.press('Enter');
    await expect(page).toHaveURL((url) => url.hash === fragment);
    await expect(page.getByRole('region', { name: region })).toBeFocused();
  }
});

test('Rückblickdialog lässt sich per Tastatur bedienen und gibt den Fokus zurück', async ({
  page,
}) => {
  await page.goto('/#impressionen');
  const dialog = page.getByRole('dialog');
  const photo = dialog.getByRole('img');
  const openAir = page.locator('[data-memory="openair"]');
  const winter = page.locator('[data-memory="winter"]');

  await openAir.focus();
  await page.keyboard.press('Enter');
  await expect(dialog.getByRole('heading', { name: 'Open Air' })).toBeVisible();
  await expect(dialog.getByRole('button', { name: 'Rückblick schließen' })).toBeFocused();
  await expect(photo).toHaveJSProperty('complete', true);
  await expect(photo).toBeVisible();
  await expect(dialog.getByRole('link', { name: 'Zum Rückblick' })).toHaveAttribute(
    'href',
    await openAir.getAttribute('href'),
  );
  await expectNoViolations(page);
  await page.keyboard.press('Escape');
  await expect(dialog).toBeHidden();
  await expect(openAir).toBeFocused();

  await page.keyboard.press('Tab');
  await expect(winter).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(dialog.getByRole('heading', { name: 'Winter Afterwork' })).toBeVisible();
  await expect(photo).toBeHidden();
  await dialog.getByRole('button', { name: 'Rückblick schließen' }).click();
  await expect(winter).toBeFocused();
});

test('Bei reduzierter Bewegung bleibt der Hero statisch', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('.hero-picture')).toBeVisible();
  await expect(page.locator('.flamingo-motion')).toBeHidden();
});

test('Flamingo-Ausschnitt behält am mobilen Breakpoint seine Höhe und Skalierung', async ({
  page,
}) => {
  await page.setViewportSize({ width: 621, height: 900 });
  await page.goto('/');
  await page.locator('body').evaluate((body) => body.ownerDocument.fonts.ready);
  const frame = page.locator('.hero-art');
  const image = page.locator('.hero-picture');
  const desktopFrame = await frame.boundingBox();
  const desktopImage = await image.boundingBox();

  await page.setViewportSize({ width: 620, height: 900 });
  const mobileFrame = await frame.boundingBox();
  const mobileImage = await image.boundingBox();

  expect(mobileFrame.height).toBe(desktopFrame.height);
  expect(mobileImage.width).toBeCloseTo(desktopImage.width);
  expect(mobileImage.height).toBeCloseTo(desktopImage.height);
  expect(mobileImage.y).toBeCloseTo(desktopImage.y);
});

test.describe('Ohne JavaScript', () => {
  test.use({ javaScriptEnabled: false, reducedMotion: 'no-preference' });

  test('Flamingo-Animation läuft ohne Schaltfläche in einer Endlosschleife', async ({ page }) => {
    await page.goto('/');
    const motion = page.locator('.flamingo-motion');
    await expect(motion).toBeVisible();
    await expect(page.locator('.motion-toggle')).toHaveCount(0);

    const animations = await motion.evaluate((element) =>
      element.getAnimations({ subtree: true }).map((animation) => ({
        state: animation.playState,
        iterations: animation.effect.getTiming().iterations,
      })),
    );
    expect(animations).toEqual([
      { state: 'running', iterations: Infinity },
      { state: 'running', iterations: Infinity },
    ]);
  });

  test('Ankerlinks und externe Rückblickquellen bleiben verfügbar', async ({ page }) => {
    await page.goto('/');
    const navigation = page.getByRole('navigation', { name: 'Hauptnavigation' });
    await navigation.getByRole('link', { name: 'Impressionen' }).click();
    await expect(page).toHaveURL(/#impressionen$/);
    await expect(page.getByRole('region', { name: /So war’s/ })).toBeVisible();
    const cards = page.locator('[data-memory]');
    await expect(cards).toHaveCount(3);
    for (const card of await cards.all()) {
      await expect(card).toHaveAttribute('href', /^https:\/\//);
    }
  });
});
