import { expect, test } from '@playwright/test';
import { gotoHome, clickCentered } from './helpers';

const switchTheme = page => page.getByRole('button', { name: /Switch to (dark|light) mode/ });

async function toggle(page, next) {
  const menu = page.getByRole('button', { name: 'Toggle menu' });
  const mobile = await menu.isVisible();
  if (mobile) await menu.click();
  const button = switchTheme(page);
  await expect(button).toHaveAccessibleName('Switch to ' + next + ' mode');
  await button.focus();
  await page.keyboard.press('Enter');
  await expect(page.locator('html')).toHaveCSS('color-scheme', next);
  await expect(button).toBeFocused();
  await expect(button).toHaveCSS('outline-style', 'solid');
  if (mobile) {
    await page.keyboard.press('Escape');
    await expect(menu).toBeFocused();
    await expect(page.locator('#mobile-navigation')).toHaveCount(0);
  }
}

test('first visit is light even on a dark device, and the choice follows navigation', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'dark' });
  await gotoHome(page);
  await expect(page.locator('body')).toHaveCSS('background-color', 'rgb(255, 255, 255)');
  await expect(page.locator('#home h1')).toBeInViewport();
  const work = page.locator('#home a[href="#work"]');
  await expect(work).toHaveAttribute('href', '#work');
  if (page.viewportSize().height >= 650) await expect(work).toBeInViewport();
  await toggle(page, 'dark');
  await expect(page.locator('body')).toHaveCSS('background-color', 'rgb(5, 5, 5)');
  await page.reload();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  await page.goto('/projects/');
  await expect(page.locator('.project-page')).toHaveCSS('background-color', 'rgb(10, 16, 28)');
  await page.locator('.project-gallery h2 a').first().click();
  await expect(page).toHaveURL(/\/projects\/[^/]+\/$/);
  await toggle(page, 'light');
  await page.goto('/pricing/');
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
  await expect(switchTheme(page)).toHaveAccessibleName('Switch to dark mode');
  await expect(page.locator('.marketing-page')).toHaveCSS('background-color', 'rgb(255, 255, 255)');
});

test('saved dark theme and the hero are visible before the app bundle runs', async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem('vgl:theme', 'dark'));
  await page.route('**/*.js', route => route.abort());
  await page.goto('/');
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  await expect(page.locator('#home')).toHaveCSS('background-color', 'rgb(5, 5, 5)');
  await expect(page.locator('#home h1')).toBeVisible();
  await expect(page.locator('#home a[href="#work"]')).toBeVisible();
  await page.goto('/404.html');
  await expect(page.locator('body')).toHaveCSS('background-color', 'rgb(5, 5, 5)');
});

test('blocked browser storage keeps the switch usable', async ({ page }) => {
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.addInitScript(() => {
    Object.defineProperty(window, 'localStorage', { get() { throw new Error('Blocked'); } });
  });
  await gotoHome(page);
  await toggle(page, 'dark');
  await toggle(page, 'light');
  expect(errors).toEqual([]);
});

test('View Our Work and direct project links reach the portfolio in dark mode', async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem('vgl:theme', 'dark'));
  await gotoHome(page);
  await page.locator('#home a[href="#work"]').click();
  await expect(page).toHaveURL(/\/#work$/);
  await expect(page.locator('#work h2').first()).toBeInViewport();
  await page.reload();
  await expect(page.locator('header .theme-toggle:enabled')).toBeAttached();
  await expect(page.locator('#work h2').first()).toBeInViewport();
  await clickCentered(page.getByRole('button', { name: 'Open details modal for Rani Sarees & Boutique' }));
  await expect(page.getByRole('button', { name: 'Close modal' })).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(page.getByRole('button', { name: 'Close modal' })).toHaveCount(0);
  await page.goto('/#contact');
  await expect(page.locator('#contact h2')).toBeInViewport();
  await page.locator('#contact-name').fill('Sample');
  await expect(page.locator('#contact-name')).toHaveValue('Sample');
});

test('the floating chat link leaves View Our Work reachable on compact phones', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 568 });
  await gotoHome(page);
  const work = page.locator('#home a[href="#work"]');
  await expect(work).toBeInViewport({ ratio: 1 });
  const button = await work.boundingBox();
  const chat = await page.locator('.floating-whatsapp').boundingBox();
  expect(button.y + button.height).toBeLessThan(chat.y);
  await work.click();
  await expect(page).toHaveURL(/\/#work$/);
});
