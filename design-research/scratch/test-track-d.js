async page => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('http://localhost:4174/scratch/component-experiments/index.html', { waitUntil: 'networkidle' });
  await page.waitForTimeout(800);
  await page.screenshot({ path: 'design-research/screens/D/D-quote-step1-1440.png' });

  // Switch to Solar & Backup Power and advance to Step 2
  await page.getByRole('button', { name: /Solar & Backup Power/i }).first().click();
  await page.waitForTimeout(200);
  await page.getByRole('button', { name: /Continue/i }).click();
  await page.waitForTimeout(250);
  await page.screenshot({ path: 'design-research/screens/D/D-quote-step2-solar-1440.png' });

  // Fill suburb and go to Step 3
  await page.fill('#suburb-in', 'Malvern, Queensburgh');
  await page.getByRole('button', { name: /Continue/i }).click();
  await page.waitForTimeout(250);
  await page.screenshot({ path: 'design-research/screens/D/D-quote-step3-1440.png' });

  // Go to Step 4 & prepare confirmation
  await page.getByRole('button', { name: /Continue/i }).click();
  await page.waitForTimeout(250);
  await page.screenshot({ path: 'design-research/screens/D/D-quote-step4-1440.png' });
  await page.getByRole('button', { name: /Prepare Quotation Request/i }).click();
  await page.waitForTimeout(250);
  await page.screenshot({ path: 'design-research/screens/D/D-quote-confirmed-1440.png' });

  // Mobile 375x812 check
  await page.getByRole('button', { name: /Reset Prototype/i }).click();
  await page.setViewportSize({ width: 375, height: 812 });
  await page.waitForTimeout(300);
  await page.screenshot({ path: 'design-research/screens/D/D-quote-step1-375.png' });
  const overflowX375 = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);
  return { ok: true, overflowX375 };
}