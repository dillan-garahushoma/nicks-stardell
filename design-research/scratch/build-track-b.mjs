import fs from 'fs';

const pairings = [
  {
    id: 'barlow-baseline',
    name: 'Baseline: Barlow (Current Production)',
    display: { name: 'Barlow', css: "'Barlow', sans-serif", weight: 800, tracking: '-0.025em', leading: '0.94' },
    body: { name: 'Barlow', css: "'Barlow', sans-serif", weight: 400 },
    mono: { name: 'System Monospace', css: "ui-monospace, SFMono-Regular, Menlo, monospace" },
    googleHref: 'https://fonts.googleapis.com/css2?family=Barlow:wght@400;500;600;700;800;900&display=swap',
    note: 'Current production setup: single-family Barlow 400–900 across display, body, UI, and forms.'
  },
  {
    id: 'pairing-01',
    name: 'Pairing 01: Space Grotesk + Instrument Sans + JetBrains Mono',
    display: { name: 'Space Grotesk', css: "'Space Grotesk', sans-serif", weight: 700, tracking: '-0.035em', leading: '0.92' },
    body: { name: 'Instrument Sans', css: "'Instrument Sans', sans-serif", weight: 400 },
    mono: { name: 'JetBrains Mono', css: "'JetBrains Mono', monospace" },
    googleHref: 'https://fonts.googleapis.com/css2?family=Instrument+Sans:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&family=Space+Grotesk:wght@500;600;700&display=swap',
    note: 'Contemporary neo-grotesque precision with architectural ink-trap character.'
  },
  {
    id: 'pairing-02',
    name: 'Pairing 02: Archivo + IBM Plex Sans + IBM Plex Mono',
    display: { name: 'Archivo', css: "'Archivo', sans-serif", weight: 800, tracking: '-0.03em', leading: '0.92' },
    body: { name: 'IBM Plex Sans', css: "'IBM Plex Sans', sans-serif", weight: 400 },
    mono: { name: 'IBM Plex Mono', css: "'IBM Plex Mono', monospace" },
    googleHref: 'https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@75..125,600..900&family=IBM+Plex+Mono:wght@400;500;600&family=IBM+Plex+Sans:wght@400;500;600;700&display=swap',
    note: 'Industrial Swiss engineering authority; IBM Plex brings unmatched technical table clarity.'
  },
  {
    id: 'pairing-03',
    name: 'Pairing 03: Plus Jakarta Sans + Public Sans + Geist Mono',
    display: { name: 'Plus Jakarta Sans', css: "'Plus Jakarta Sans', sans-serif", weight: 800, tracking: '-0.035em', leading: '0.95' },
    body: { name: 'Public Sans', css: "'Public Sans', sans-serif", weight: 400 },
    mono: { name: 'Geist Mono', css: "'Geist Mono', monospace" },
    googleHref: 'https://fonts.googleapis.com/css2?family=Geist+Mono:wght@400;500&family=Plus+Jakarta+Sans:wght@600;700;800&family=Public+Sans:wght@400;500;600;700&display=swap',
    note: 'High-legibility civic/engineering grotesque pairing with crisp modern geometry.'
  },
  {
    id: 'pairing-04',
    name: 'Pairing 04: Bricolage Grotesque + DM Sans + Space Mono',
    display: { name: 'Bricolage Grotesque', css: "'Bricolage Grotesque', sans-serif", weight: 700, tracking: '-0.035em', leading: '0.93' },
    body: { name: 'DM Sans', css: "'DM Sans', sans-serif", weight: 400 },
    mono: { name: 'Space Mono', css: "'Space Mono', monospace" },
    googleHref: 'https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,600..800&family=DM+Sans:opsz,wght@9..40,400;9..40,500;9..40,700&family=Space+Mono:wght@400;700&display=swap',
    note: 'Distinctive variable-optical-size grotesque display paired with clean geometric body.'
  },
  {
    id: 'pairing-05',
    name: 'Pairing 05: Barlow Condensed + Inter + JetBrains Mono',
    display: { name: 'Barlow Condensed', css: "'Barlow Condensed', sans-serif", weight: 700, tracking: '-0.02em', leading: '0.88' },
    body: { name: 'Inter', css: "'Inter', sans-serif", weight: 400 },
    mono: { name: 'JetBrains Mono', css: "'JetBrains Mono', monospace" },
    googleHref: 'https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@600;700;800&family=Inter:opsz,wght@14..32,400..700&family=JetBrains+Mono:wght@400;500&display=swap',
    note: 'Retains Stardell Barlow DNA in tall, poster-scale condensed display while upgrading body copy to Inter.'
  },
  {
    id: 'pairing-06',
    name: 'Pairing 06: Newsreader + Instrument Sans + Roboto Mono',
    display: { name: 'Newsreader', css: "'Newsreader', serif", weight: 600, tracking: '-0.025em', leading: '0.95' },
    body: { name: 'Instrument Sans', css: "'Instrument Sans', sans-serif", weight: 400 },
    mono: { name: 'Roboto Mono', css: "'Roboto Mono', monospace" },
    googleHref: 'https://fonts.googleapis.com/css2?family=Instrument+Sans:wght@400;500;600;700&family=Newsreader:opsz,wght@6..72,500..700&family=Roboto+Mono:wght@400;500&display=swap',
    note: 'Architectural editorial serif display stress-tested against industrial contracting credibility.'
  }
];

for (const p of pairings) {
  const html = `<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${p.name} — Stardell Typography Specimen</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="${p.googleHref}" rel="stylesheet">
  <style>
    * { box-sizing: border-box; }
    body {
      margin: 0;
      background: #F6F5F1;
      color: #0F1C2A;
      font-family: ${p.body.css};
      font-weight: ${p.body.weight};
      line-height: 1.6;
      -webkit-font-smoothing: antialiased;
    }
    header {
      display: flex; align-items: center; justify-content: space-between;
      padding: 18px 28px; background: #FFFFFF; border-bottom: 1px solid #D6D2C7;
    }
    .nav { display: flex; gap: 22px; font-size: 0.9rem; font-weight: 600; }
    .nav a { color: #0F1C2A; text-decoration: none; }
    .mono { font-family: ${p.mono.css}; font-variant-numeric: tabular-nums; }
    .wrap { max-width: 1360px; margin: 0 auto; padding: 36px 28px 64px; }
    .eyebrow { font-family: ${p.mono.css}; font-size: 11px; letter-spacing: 0.14em; text-transform: uppercase; color: #4A5563; }
    h1.hero-display {
      font-family: ${p.display.css};
      font-weight: ${p.display.weight};
      letter-spacing: ${p.display.tracking};
      line-height: ${p.display.leading};
      font-size: 11vw;
      margin: 14px 0 22px;
      color: #0B1B2B;
      word-break: break-word;
    }
    @media (max-width: 767px) {
      h1.hero-display { font-size: 15vw; }
      .nav { display: none; }
    }
    h2 {
      font-family: ${p.display.css};
      font-weight: ${p.display.weight};
      letter-spacing: -0.025em;
      line-height: 1.1;
      font-size: clamp(1.75rem, 3vw, 2.75rem);
      margin: 0 0 14px;
    }
    h3 {
      font-family: ${p.display.css};
      font-weight: 700;
      font-size: 1.25rem;
      margin: 0 0 8px;
    }
    .grid-2 { display: grid; grid-template-columns: 1.15fr 0.85fr; gap: 32px; margin-top: 28px; }
    .grid-3 { display: grid; grid-template-columns: repeat(3, 1fr); gap: 18px; margin-top: 32px; }
    .card { background: #FFFFFF; border: 1px solid #D6D2C7; padding: 24px; border-radius: 6px; }
    .btn-row { display: flex; flex-wrap: wrap; gap: 12px; margin-top: 20px; }
    button.primary {
      font-family: ${p.body.css}; font-weight: 600; font-size: 0.9375rem;
      background: #0F4C81; color: #FFFFFF; border: 0; padding: 13px 22px; border-radius: 6px;
    }
    button.secondary {
      font-family: ${p.body.css}; font-weight: 600; font-size: 0.9375rem;
      background: #EAE7DF; color: #0F1C2A; border: 1px solid #D6D2C7; padding: 13px 20px; border-radius: 6px;
    }
    table { width: 100%; border-collapse: collapse; margin-top: 16px; background: #FFFFFF; border: 1px solid #D6D2C7; font-size: 0.875rem; }
    th, td { padding: 10px 14px; border-bottom: 1px solid #D6D2C7; text-align: left; }
    th { font-family: ${p.mono.css}; font-size: 11px; text-transform: uppercase; letter-spacing: 0.1em; color: #4A5563; background: #FAF9F6; }
    label { display: block; font-size: 0.75rem; font-weight: 700; text-transform: uppercase; letter-spacing: 0.08em; color: #4A5563; margin-bottom: 6px; }
    input, select { width: 100%; font-family: ${p.body.css}; font-size: 0.9375rem; padding: 11px 13px; border: 1px solid #D6D2C7; border-radius: 6px; background: #FAF9F6; }
    @media (max-width: 820px) {
      .grid-2, .grid-3 { grid-template-columns: 1fr; }
      .wrap { padding: 22px 18px 48px; }
    }
  </style>
</head>
<body>
  <header>
    <div>
      <strong style="font-family:${p.display.css};letter-spacing:-0.02em;">STARDELL ELECTRICAL</strong>
      <span class="eyebrow" style="display:block;">${p.name}</span>
    </div>
    <nav class="nav">
      <a href="#services">Services</a>
      <a href="#specs">Compliance</a>
      <a href="#quote">Quotation</a>
    </nav>
    <button class="primary">031 464 5099</button>
  </header>

  <main class="wrap">
    <span class="eyebrow">Specimen · Desktop 11vw / Mobile 15vw · ${p.display.name} + ${p.body.name}</span>
    <h1 class="hero-display">POWER &amp; SAFETY.</h1>

    <div class="grid-2">
      <div>
        <h2>Compliant electrical engineering across KZN.</h2>
        <p>Stardell Electrical executes residential wiring, commercial three-phase distribution maintenance, Certificates of Compliance (CoC), earthing and lightning protection, and brand-new solar and backup power installations from Queensburgh, Malvern.</p>
        <p style="color:#4A5563;font-size:0.9375rem;">${p.note} Notice the paragraph rhythm, character aperture on figures like 031 464 5099, and punctuation balance across technical copy.</p>
        <div class="btn-row">
          <button class="primary">Request a Quotation</button>
          <button class="secondary">Book CoC Inspection</button>
        </div>
      </div>

      <div id="quote" class="card">
        <span class="eyebrow">Form Hierarchy Test</span>
        <h3 style="margin-top:6px;">Quick Scoping Input</h3>
        <div style="display:grid;gap:14px;margin-top:14px;">
          <div>
            <label for="suburb">Property Suburb *</label>
            <input id="suburb" type="text" value="Malvern, Queensburgh (4092)" />
          </div>
          <div>
            <label for="svc">Electrical Service *</label>
            <select id="svc">
              <option>Electrical Certificate of Compliance (CoC)</option>
              <option>New Solar Equipment Installation (New Only)</option>
            </select>
          </div>
        </div>
      </div>
    </div>

    <section id="services" class="grid-3">
      <article class="card">
        <span class="eyebrow">01 · Residential</span>
        <h3 style="margin-top:8px;">Home Wiring &amp; DB Upgrades</h3>
        <p style="margin:0;font-size:0.9375rem;color:#4A5563;">DIN-rail distribution board replacements, earth leakage diagnostics, and dedicated circuits.</p>
      </article>
      <article class="card">
        <span class="eyebrow">02 · Compliance</span>
        <h3 style="margin-top:8px;">Certificates of Compliance</h3>
        <p style="margin:0;font-size:0.9375rem;color:#4A5563;">Pre-sale electrical testing, earth continuity checks, and remedial fault clearance.</p>
      </article>
      <article class="card">
        <span class="eyebrow">03 · Solar &amp; Backup</span>
        <h3 style="margin:0;font-size:0.9375rem;color:#4A5563;">New Solar &amp; Inverter Systems</h3>
        <p style="margin:0;font-size:0.9375rem;color:#4A5563;">Brand-new solar equipment, hybrid inverters, and generator changeover integration.</p>
      </article>
    </section>

    <section id="specs" style="margin-top:34px;">
      <span class="eyebrow">Technical Specification Table (${p.mono.name})</span>
      <table>
        <thead>
          <tr><th>System Scope</th><th>Reference Standard</th><th>Rating / Parameter</th><th>Equipment Policy</th></tr>
        </thead>
        <tbody>
          <tr><td>Single-Phase Residential DB</td><td class="mono">SANS 10142-1</td><td class="mono">230V AC · 60A · 30mA RCD</td><td>Compliant DIN-rail</td></tr>
          <tr><td>Three-Phase Light Industrial</td><td class="mono">SANS 10142-1</td><td class="mono">400V AC · 100A–250A</td><td>Site-verified</td></tr>
          <tr><td>Solar PV &amp; Hybrid Inverter</td><td class="mono">NRS 097-2-1</td><td class="mono">5.0kW – 16.0kW</td><td>Brand-new equipment only</td></tr>
          <tr><td>Earthing &amp; Lightning Protection</td><td class="mono">SANS 62305</td><td class="mono">&lt; 10 Ω Earth Resistance</td><td>Certified inspection</td></tr>
        </tbody>
      </table>
    </section>
  </main>
</body>
</html>`;
  fs.writeFileSync(`design-research/typography/${p.id}.html`, html);
}
console.log('Generated 7 typography specimen HTML files.');
