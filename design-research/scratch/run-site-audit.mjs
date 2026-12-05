import { spawn } from 'child_process';
import fs from 'fs';

const targets = JSON.parse(fs.readFileSync(process.argv[2], 'utf8'));

function runCliAsync(args, timeoutMs = 35000) {
  return new Promise((resolve) => {
    const child = spawn('cmd.exe', ['/c', 'playwright-cli.cmd', ...args], { stdio: ['ignore', 'pipe', 'pipe'] });
    let stdout = '';
    let stderr = '';
    let settled = false;
    child.stdout.on('data', d => { stdout += d.toString(); });
    child.stderr.on('data', d => { stderr += d.toString(); });
    const timer = setTimeout(() => {
      if (!settled) {
        settled = true;
        try { child.kill('SIGKILL'); } catch {}
        resolve({ status: -1, stdout, stderr, error: `Timeout after ${timeoutMs}ms` });
      }
    }, timeoutMs);
    child.on('close', (code) => {
      if (!settled) {
        settled = true;
        clearTimeout(timer);
        resolve({ status: code, stdout, stderr, error: null });
      }
    });
  });
}

for (const { track, slug, url } of targets) {
  console.log(`\n=== Auditing [${track}] ${slug}: ${url} ===`);
  const outDir = `design-research/screens/${track}`;
  const srcDir = `design-research/sources/${slug}`;
  fs.mkdirSync(outDir, { recursive: true });
  fs.mkdirSync(srcDir, { recursive: true });
  const prefix = `${outDir}/${track}-${slug}`;

  const auditCode = `async page => {
  await page.waitForLoadState('domcontentloaded');
  await page.waitForTimeout(2200);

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

      const bgCounts = {};
      const textCounts = {};
      for (const el of [...document.querySelectorAll('body, main, section, header, footer, article, div, h1, h2, p, a, button')].slice(0, 160)) {
        const s = getComputedStyle(el);
        if (s.backgroundColor && s.backgroundColor !== 'rgba(0, 0, 0, 0)') {
          bgCounts[s.backgroundColor] = (bgCounts[s.backgroundColor] || 0) + 1;
        }
        if (s.color) {
          textCounts[s.color] = (textCounts[s.color] || 0) + 1;
        }
      }
      const imgs = [...document.querySelectorAll('img')].map(i => ({
        src: (i.currentSrc || i.src || '').slice(0, 130),
        w: i.naturalWidth,
        h: i.naturalHeight,
        loading: i.loading || 'eager',
        alt: (i.alt || '').slice(0, 50),
      }));
      const resources = performance.getEntriesByType('resource').map(r => ({
        name: r.name.slice(0, 120),
        type: r.initiatorType,
        bytes: r.transferSize || r.encodedBodySize || 0,
      }));
      const fontsLoaded = [...document.fonts].filter(f => f.status === 'loaded').map(f => f.family + ':' + f.weight);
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
        imgsSample: imgs.slice(0, 8),
        fontsLoaded: [...new Set(fontsLoaded)].slice(0, 12),
        fontFiles: resources.filter(r => /woff2|woff|ttf|font/i.test(r.name) || r.type === 'font').slice(0, 8),
        heavyResources: resources.sort((a,b)=>b.bytes - a.bytes).slice(0, 8),
        totalTransferredKB: Math.round(resources.reduce((acc, r) => acc + r.bytes, 0) / 1024),
        navItems: [...document.querySelectorAll('header a, nav a')].slice(0, 12).map(a => (a.innerText || '').trim()).filter(Boolean),
        a11y: {
          hasLang: !!document.documentElement.lang,
          h1Count: document.querySelectorAll('h1').length,
          imgsMissingAlt: imgs.filter(i => !i.alt).length,
          hasSkipLink: !!document.querySelector('a[href="#main"], a[href="#content"], .skip-link'),
        }
      };
    }, label);
  };

  await page.setViewportSize({ width: 1440, height: 900 });
  await page.waitForTimeout(500);
  await page.screenshot({ path: '${prefix}-1440-hero.png' });
  const desktop = await measure('desktop-1440');

  try {
    await page.screenshot({ path: '${prefix}-1440-fullpage.png', fullPage: true, timeout: 12000 });
  } catch {
    try { await page.screenshot({ path: '${prefix}-1440-fullpage.png', fullPage: false }); } catch {}
  }

  await page.setViewportSize({ width: 768, height: 1024 });
  await page.waitForTimeout(350);
  await page.screenshot({ path: '${prefix}-768-hero.png' });

  await page.setViewportSize({ width: 375, height: 812 });
  await page.waitForTimeout(450);
  await page.screenshot({ path: '${prefix}-375-hero.png' });
  const mobile = await measure('mobile-375');
  try {
    await page.screenshot({ path: '${prefix}-375-fullpage.png', fullPage: true, timeout: 12000 });
  } catch {}

  return { desktop, mobile };
}`;

  fs.writeFileSync('design-research/scratch/tmp-audit.js', auditCode);
  const sName = `s_${slug.replace(/[^a-z0-9]/gi, '').slice(0, 12)}`;
  const openRes = await runCliAsync(['-s=' + sName, 'open', url, '--browser=chromium'], 28000);
  if (openRes.status !== 0) {
    console.log('OPEN FAILED:', slug, (openRes.error || openRes.stderr || openRes.stdout).slice(0, 200));
    fs.writeFileSync(`${srcDir}/metrics.json`, JSON.stringify({ slug, url, status: 'FAILED_OPEN', error: (openRes.error || openRes.stderr || openRes.stdout).slice(0, 400) }, null, 2));
    await runCliAsync(['-s=' + sName, 'close'], 5000);
    continue;
  }

  const runRes = await runCliAsync(['-s=' + sName, 'run-code', '--filename=design-research/scratch/tmp-audit.js'], 50000);
  await runCliAsync(['-s=' + sName, 'close'], 6000);

  if (runRes.status !== 0) {
    console.log('RUN FAILED:', slug, (runRes.error || runRes.stderr).slice(0, 200));
    fs.writeFileSync(`${srcDir}/metrics.json`, JSON.stringify({ slug, url, status: 'FAILED_AUDIT', error: runRes.error, stderr: runRes.stderr.slice(0, 400) }, null, 2));
    continue;
  }

  const match = runRes.stdout.match(/### Result\r?\n([\s\S]*?)\r?\n### Ran Playwright code/);
  let parsed = null;
  if (match) {
    try { parsed = JSON.parse(match[1].trim()); } catch {}
  }
  fs.writeFileSync(`${srcDir}/metrics.json`, JSON.stringify({ slug, url, status: 'OK', dateInspected: '2026-12-06', data: parsed, rawExcerpt: parsed ? undefined : runRes.stdout.slice(0, 1200) }, null, 2));
  console.log('OK:', slug, parsed?.desktop?.title || 'saved');
}
