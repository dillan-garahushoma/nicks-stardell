// Generates an audit function for `playwright-cli run-code --filename=...`
// Usage: node design-research/scratch/make-audit.mjs <track> <slug> [outDir]
import fs from 'fs';
import path from 'path';

const [,, track, slug, outDirArg] = process.argv;
if (!track || !slug) {
  console.error('Usage: node make-audit.mjs <track> <slug> [outDir]');
  process.exit(1);
}

const outDir = outDirArg || `design-research/screens/${track}`;
fs.mkdirSync(outDir, { recursive: true });
fs.mkdirSync(`design-research/sources/${slug}`, { recursive: true });

const prefix = `${outDir}/${track}-${slug}`;

const script = `async page => {
  await page.waitForLoadState('domcontentloaded');
  await page.waitForTimeout(1800);
  try { await page.waitForLoadState('networkidle', { timeout: 6000 }); } catch {}

  const measure = async (label) => {
    return await page.evaluate((lbl) => {
      const pick = (sel) => {
        const els = [...document.querySelectorAll(sel)].filter(el => {
          const r = el.getBoundingClientRect();
          const st = getComputedStyle(el);
          return r.width > 0 && r.height > 0 && st.display !== 'none' && st.visibility !== 'hidden';
        });
        return els[0] || null;
      };
      const styleOf = (el) => {
        if (!el) return null;
        const s = getComputedStyle(el);
        const r = el.getBoundingClientRect();
        return {
          tag: el.tagName,
          text: (el.innerText || '').trim().slice(0, 80),
          fontFamily: s.fontFamily,
          fontSize: s.fontSize,
          fontWeight: s.fontWeight,
          letterSpacing: s.letterSpacing,
          lineHeight: s.lineHeight,
          color: s.color,
          backgroundColor: s.backgroundColor,
          borderRadius: s.borderRadius,
          boxShadow: s.boxShadow !== 'none' ? s.boxShadow : null,
          backdropFilter: s.backdropFilter !== 'none' ? s.backdropFilter : null,
          width: Math.round(r.width),
          height: Math.round(r.height),
        };
      };

      const h1 = pick('h1');
      const h2 = pick('h2');
      const body = document.body;
      const header = pick('header') || pick('nav');
      const navLink = pick('header a, nav a, header button, nav button');
      const buttons = [...document.querySelectorAll('a, button')].filter(el => {
        const r = el.getBoundingClientRect();
        const s = getComputedStyle(el);
        return r.width > 60 && r.height >= 28 && r.top >= 0 && r.top < 950 && s.display !== 'none';
      });
      const primaryBtn = buttons.find(b => {
        const bg = getComputedStyle(b).backgroundColor;
        return bg && bg !== 'rgba(0, 0, 0, 0)' && bg !== 'transparent';
      }) || buttons[0] || null;
      const secondaryBtn = buttons.find(b => b !== primaryBtn) || null;

      // Collect unique bg/text/accent colours visible
      const bgCounts = {};
      const textCounts = {};
      for (const el of [...document.querySelectorAll('body, main, section, header, footer, article, div, h1, h2, p, a, button')].slice(0, 200)) {
        const s = getComputedStyle(el);
        if (s.backgroundColor && s.backgroundColor !== 'rgba(0, 0, 0, 0)') {
          bgCounts[s.backgroundColor] = (bgCounts[s.backgroundColor] || 0) + 1;
        }
        if (s.color) {
          textCounts[s.color] = (textCounts[s.color] || 0) + 1;
        }
      }

      const imgs = [...document.querySelectorAll('img')].map(i => ({
        src: (i.currentSrc || i.src || '').slice(0, 140),
        w: i.naturalWidth,
        h: i.naturalHeight,
        loading: i.loading || 'eager',
        alt: (i.alt || '').slice(0, 60),
      }));

      const resources = performance.getEntriesByType('resource').map(r => ({
        name: r.name.slice(0, 120),
        type: r.initiatorType,
        bytes: r.transferSize || r.encodedBodySize || 0,
        dur: Math.round(r.duration),
      }));

      const fontsLoaded = [...document.fonts].filter(f => f.status === 'loaded').map(f => ({
        family: f.family,
        weight: f.weight,
        style: f.style,
      }));

      const maxContainerWidth = (() => {
        const candidates = [...document.querySelectorAll('main > div, section > div, header > div, .container, [class*="max-w"]')];
        const widths = candidates.map(c => Math.round(c.getBoundingClientRect().width)).filter(w => w > 300 && w < 1430);
        return widths.length ? Math.max(...widths) : null;
      })();

      return {
        label: lbl,
        url: location.href,
        title: document.title,
        docHeight: document.documentElement.scrollHeight,
        overflowX: document.documentElement.scrollWidth > window.innerWidth,
        maxContainerWidth,
        h1: styleOf(h1),
        h2: styleOf(h2),
        body: styleOf(body),
        header: styleOf(header),
        navLink: styleOf(navLink),
        primaryBtn: styleOf(primaryBtn),
        secondaryBtn: styleOf(secondaryBtn),
        topBackgrounds: Object.entries(bgCounts).sort((a,b)=>b[1]-a[1]).slice(0, 8),
        topTextColors: Object.entries(textCounts).sort((a,b)=>b[1]-a[1]).slice(0, 8),
        imgCount: imgs.length,
        imgsSample: imgs.slice(0, 10),
        fontsLoaded: fontsLoaded.slice(0, 15),
        fontFiles: resources.filter(r => /woff2|woff|ttf|font/i.test(r.name) || r.type === 'font').slice(0, 10),
        heavyResources: resources.sort((a,b)=>b.bytes - a.bytes).slice(0, 10),
        totalTransferredKB: Math.round(resources.reduce((acc, r) => acc + r.bytes, 0) / 1024),
        a11y: {
          hasLang: !!document.documentElement.lang,
          h1Count: document.querySelectorAll('h1').length,
          imgsMissingAlt: imgs.filter(i => !i.alt).length,
          hasSkipLink: !!document.querySelector('a[href="#main"], a[href="#content"], .skip-link'),
        }
      };
    }, label);
  };

  // 1. Desktop 1440x900
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.waitForTimeout(600);
  await page.screenshot({ path: '${prefix}-1440-hero.png' });
  const desktop = await measure('desktop-1440');

  // Hover & focus on primary CTA if present
  try {
    const btn = page.locator('a, button').filter({ hasText: /quote|contact|get started|learn more|explore|discover|shop|buy|book|enquire|call|request|start|view/i }).first();
    if (await btn.count() > 0) {
      await btn.scrollIntoViewIfNeeded();
      await btn.hover();
      await page.waitForTimeout(250);
      await page.screenshot({ path: '${prefix}-1440-hover.png' });
      await btn.focus();
      await page.waitForTimeout(150);
      await page.screenshot({ path: '${prefix}-1440-focus.png' });
    }
  } catch {}

  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(300);
  try {
    await page.screenshot({ path: '${prefix}-1440-fullpage.png', fullPage: true });
  } catch {
    await page.screenshot({ path: '${prefix}-1440-fullpage.png', fullPage: false });
  }

  // 2. Tablet 768x1024
  await page.setViewportSize({ width: 768, height: 1024 });
  await page.waitForTimeout(500);
  await page.screenshot({ path: '${prefix}-768-hero.png' });

  // 3. Mobile 375x812
  await page.setViewportSize({ width: 375, height: 812 });
  await page.waitForTimeout(600);
  await page.screenshot({ path: '${prefix}-375-hero.png' });
  const mobile = await measure('mobile-375');
  try {
    await page.screenshot({ path: '${prefix}-375-fullpage.png', fullPage: true });
  } catch {}

  return { desktop, mobile };
}`;

fs.writeFileSync('design-research/scratch/current-audit.js', script);
console.log('Generated current-audit.js for', prefix);
