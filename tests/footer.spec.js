import { expect, test } from '@playwright/test';
import { BRAND, CONTACT, NAV_LINKS, SOCIALS } from '../src/data/portfolioData.js';
import { pages, policyPages, servicePath, services } from '../src/data/marketingPages.js';
import { waLink } from '../src/utils/whatsapp.js';

test('every VGL document includes the complete footer before hydration', async ({ request, page }) => {
  const expected = [
    ...services.map(service => servicePath(service.slug)),
    ...policyPages.map(page => page.path),
    ...Object.values(SOCIALS),
    '/projects/', CONTACT.phoneHref, 'mailto:' + CONTACT.email, waLink(),
  ];
  for (const path of ['/', ...pages.map(page => page.path), '/404.html']) {
    const response = await request.get(path);
    expect(response.ok(), path).toBe(true);
    const html = await response.text();
    const { count, footer, links } = await page.evaluate(markup => {
      const footers = new DOMParser().parseFromString(markup, 'text/html').querySelectorAll('footer');
      return {
        count: footers.length,
        footer: footers[0]?.textContent,
        links: Array.from(footers[0]?.querySelectorAll('a') ?? [], link => link.getAttribute('href')),
      };
    }, html);
    expect(count, path).toBe(1);
    expect(links, path).toEqual(expect.arrayContaining(expected));
    for (const { href } of NAV_LINKS) {
      expect(links, path).toContain(path === '/' ? href : '/' + href);
    }
    for (const content of [BRAND.msmeId, BRAND.copyright, CONTACT.location, 'Cookie Settings']) {
      expect(footer, path).toContain(content);
    }
    if (path === '/404.html') expect(html).toContain('name="robots" content="noindex"');
  }
});

test('footer navigation remains readable and keyboard accessible in both themes', async ({ page, browserName }) => {
  await page.goto('/projects/');
  const footer = page.getByRole('contentinfo');
  await expect(footer.getByRole('heading')).toHaveText(['Solutions', 'Company', 'Legal & Support', 'Contact']);
  await expect(footer.getByRole('navigation', { name: 'Policies' }).getByRole('link')).toHaveCount(policyPages.length);
  const theme = page.getByRole('button', { name: /Switch to (dark|light) mode/ });
  for (const mode of ['light', 'dark']) {
    if (mode === 'dark') await theme.click();
    await expect(page.locator('html')).toHaveAttribute('data-theme', mode);
    await expect(footer).toHaveCSS('color-scheme', 'dark');
    const profile = footer.getByRole('link', { name: 'LinkedIn' });
    await profile.focus();
    await page.keyboard.press('Tab');
    const instagram = footer.getByRole('link', { name: 'Instagram', exact: true });
    // WebKit's default keyboard navigation skips links in favor of form controls.
    if (browserName === 'webkit') await instagram.focus();
    await expect(instagram).toBeFocused();
    await expect(instagram).toHaveCSS('outline-style', 'solid');
    expect(await footer.evaluate(el => el.scrollWidth <= el.clientWidth)).toBe(true);
  }
  await footer.getByRole('link', { name: 'Projects', exact: true }).click();
  await expect(page).toHaveURL(/\/#work$/);
  await expect(page.locator('#work h2').first()).toBeInViewport();
});
