async page => {
  const results = [];
  for (let i = 1; i <= 8; i++) {
    const id = `palette-0${i}`;
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto(`http://localhost:4174/palettes/${id}.html`, { waitUntil: 'networkidle' });
    await page.waitForTimeout(400);
    await page.screenshot({ path: `design-research/screens/A/A-${id}-1440-fullpage.png`, fullPage: true });
    await page.setViewportSize({ width: 375, height: 812 });
    await page.waitForTimeout(250);
    await page.screenshot({ path: `design-research/screens/A/A-${id}-375-hero.png` });
    const h1 = await page.evaluate(() => {
      const el = document.querySelector('h1');
      const s = getComputedStyle(el);
      return { font: s.fontFamily, size: s.fontSize, bg: getComputedStyle(document.body).backgroundColor };
    });
    results.push({ id, h1 });
  }
  return results;
}