async page => {
  const results = {};

  // 1. Desktop 1440x900
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('http://localhost:4174/glass/test.html', { waitUntil: 'networkidle' });
  await page.waitForTimeout(1600);
  await page.screenshot({ path: 'design-research/screens/E/E-glass-test-1440-hero.png' });
  await page.screenshot({ path: 'design-research/screens/E/E-glass-test-1440-fullpage.png', fullPage: true });
  results.desktop = await page.evaluate(() => ({
    frame: document.getElementById('m-frame').textContent,
    fps: document.getElementById('m-fps').textContent,
    support: document.getElementById('m-support').textContent,
    reducedMotion: document.getElementById('m-rm').textContent,
  }));

  // 2. Reduced motion
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.reload({ waitUntil: 'networkidle' });
  await page.waitForTimeout(1000);
  await page.screenshot({ path: 'design-research/screens/E/E-glass-test-1440-reduced-motion.png' });
  results.reducedMotion = await page.evaluate(() => ({
    frame: document.getElementById('m-frame').textContent,
    fps: document.getElementById('m-fps').textContent,
    reducedMotion: document.getElementById('m-rm').textContent,
    panTransform: getComputedStyle(document.getElementById('pan-img')).transform,
  }));
  await page.emulateMedia({ reducedMotion: 'no-preference' });

  // 3. Fallback simulation
  await page.reload({ waitUntil: 'networkidle' });
  await page.waitForTimeout(800);
  await page.click('#toggle-fallback');
  await page.waitForTimeout(600);
  await page.screenshot({ path: 'design-research/screens/E/E-glass-test-1440-fallback.png' });

  // 4. Pixel-class Android emulation (412x915) + 4x CPU slowdown via CDP
  await page.click('#toggle-fallback');
  await page.setViewportSize({ width: 412, height: 915 });
  await page.waitForTimeout(1400);
  await page.screenshot({ path: 'design-research/screens/E/E-glass-test-412-pixel.png' });
  results.pixelEmulated = await page.evaluate(() => ({
    frame: document.getElementById('m-frame').textContent,
    fps: document.getElementById('m-fps').textContent,
  }));

  const client = await page.context().newCDPSession(page);
  await client.send('Emulation.setCPUThrottlingRate', { rate: 4 });
  await page.waitForTimeout(2200);
  await page.screenshot({ path: 'design-research/screens/E/E-glass-test-412-pixel-4xcpu.png' });
  results.pixel4xCpu = await page.evaluate(() => ({
    frame: document.getElementById('m-frame').textContent,
    fps: document.getElementById('m-fps').textContent,
  }));
  await client.send('Emulation.setCPUThrottlingRate', { rate: 1 });

  return results;
}