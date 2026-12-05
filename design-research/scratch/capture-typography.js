async page => {
  const ids = ['barlow-baseline','pairing-01','pairing-02','pairing-03','pairing-04','pairing-05','pairing-06'];
  const out = [];
  for (const id of ids) {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto(`http://localhost:4174/typography/${id}.html`, { waitUntil: 'networkidle' });
    await page.waitForTimeout(450);
    await page.screenshot({ path: `design-research/screens/B/B-${id}-1440-hero.png` });
    await page.screenshot({ path: `design-research/screens/B/B-${id}-1440-fullpage.png`, fullPage: true });
    const d = await page.evaluate(() => {
      const h1 = getComputedStyle(document.querySelector('h1'));
      const h2 = getComputedStyle(document.querySelector('h2'));
      const body = getComputedStyle(document.body);
      const tdMono = getComputedStyle(document.querySelector('td.mono'));
      return {
        h1: { family: h1.fontFamily, size: h1.fontSize, lineHeight: h1.lineHeight, weight: h1.fontWeight },
        h2: { family: h2.fontFamily, size: h2.fontSize, lineHeight: h2.lineHeight },
        body: { family: body.fontFamily, size: body.fontSize, lineHeight: body.lineHeight },
        mono: { family: tdMono.fontFamily, size: tdMono.fontSize },
        overflowX1440: document.documentElement.scrollWidth > window.innerWidth
      };
    });

    await page.setViewportSize({ width: 375, height: 812 });
    await page.waitForTimeout(300);
    await page.screenshot({ path: `design-research/screens/B/B-${id}-375-hero.png` });
    const m = await page.evaluate(() => {
      const h1 = getComputedStyle(document.querySelector('h1'));
      return {
        h1Size375: h1.fontSize,
        overflowX375: document.documentElement.scrollWidth > window.innerWidth
      };
    });
    out.push({ id, desktop: d, mobile: m });
  }
  return out;
}