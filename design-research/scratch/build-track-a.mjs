import fs from 'fs';
import path from 'path';

// Exact WCAG 2.1 relative luminance & contrast ratio calculation
function hexToRgb(hex) {
  const clean = hex.replace('#', '').trim();
  const full = clean.length === 3 ? clean.split('').map(c => c + c).join('') : clean;
  const num = parseInt(full, 16);
  return [(num >> 16) & 255, (num >> 8) & 255, num & 255];
}

function relativeLuminance(hex) {
  const [r, g, b] = hexToRgb(hex).map(v => {
    const s = v / 255;
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrastRatio(hex1, hex2) {
  const l1 = relativeLuminance(hex1);
  const l2 = relativeLuminance(hex2);
  const lighter = Math.max(l1, l2);
  const darker = Math.min(l1, l2);
  return Number(((lighter + 0.05) / (darker + 0.05)).toFixed(2));
}

function wcagLevel(ratio, isLarge = false) {
  if (isLarge) {
    if (ratio >= 4.5) return 'AAA (Large)';
    if (ratio >= 3.0) return 'AA (Large)';
    return 'FAIL';
  }
  if (ratio >= 7.0) return 'AAA';
  if (ratio >= 4.5) return 'AA';
  if (ratio >= 3.0) return 'AA Large / UI Only';
  return 'FAIL';
}

const palettes = [
  {
    id: 'palette-01',
    name: 'Precision Navy & Warm Limestone',
    slug: 'precision-navy-limestone',
    direction: 'Deep navy architectural authority grounded on warm limestone instead of sterile clinical white.',
    tokens: {
      lightFoundation: '#F6F5F1',
      darkFoundation: '#0B1B2B',
      primarySurface: '#FFFFFF',
      secondarySurface: '#EAE7DF',
      mainTextOnLight: '#0F1C2A',
      mutedTextOnLight: '#4A5563',
      mainTextOnDark: '#F6F5F1',
      mutedTextOnDark: '#A8B8C8',
      actionAccent: '#0F4C81',
      interactiveHover: '#0A365C',
      primaryButtonText: '#FFFFFF',
      secondaryButtonBg: '#EAE7DF',
      secondaryButtonText: '#0F1C2A',
      secondaryButtonHover: '#DDD8CD',
      textLinkOnLight: '#0B4678',
      textLinkOnDark: '#7DD3FC',
      focusIndicatorLight: '#002EE6',
      focusIndicatorDark: '#60A5FA',
      borderSubtle: '#D6D2C7',
      semantic: {
        success: { bg: '#DCFCE7', text: '#14532D', border: '#86EFAC' },
        warning: { bg: '#FEF3C7', text: '#78350F', border: '#FCD34D' },
        error: { bg: '#FEE2E2', text: '#7F1D1D', border: '#FCA5A5' },
        info: { bg: '#E0F2FE', text: '#0C4A6E', border: '#7DD3FC' }
      }
    },
    neutralRamp: {
      '50': '#FAF9F6',
      '100': '#F6F5F1',
      '200': '#EAE7DF',
      '300': '#D6D2C7',
      '400': '#9AA3AE',
      '500': '#677382',
      '600': '#4A5563',
      '700': '#2E3A48',
      '800': '#182636',
      '900': '#0B1B2B',
      '950': '#06101A'
    },
    surfaceDistribution: '70% Warm Limestone (#F6F5F1) & Crisp Card (#FFFFFF) / 22% Deep Navy (#0B1B2B) dark sections & footer / 8% Accent & Warm Stone (#EAE7DF)',
    intendedUsage: 'Editorial and architectural layouts for Stardell where residential warmth meets commercial engineering precision.',
    rationale: 'Replaces cold #FFFFFF/slate-50 defaults with warm limestone (#F6F5F1), making dark navy headings and photography feel tactile and bespoke.',
    potentialWeaknesses: 'Warm limestone can look slightly yellowed if paired with cool-tinted stock photography that has harsh cyan casts.',
    logoCoexistence: {
      onLightFoundation: 'Strong. Cobalt #002EE6 Star-A and #02083D stroke sit cleanly on #F6F5F1 and #FFFFFF with crisp edges.',
      onDarkFoundation: 'Fails without a badge/outline adjustment: #02083D stroke disappears into #0B1B2B and #002EE6 cobalt loses edge contrast against dark navy (contrast ~2.1:1). Requires either a crisp #FFFFFF/#F6F5F1 container pill or white outer stroke variant.'
    }
  },
  {
    id: 'palette-02',
    name: 'Graphite & Electric Cobalt',
    slug: 'graphite-electric-cobalt',
    direction: 'Industrial precision engineering inspired by switchgear housings, anodized aluminium, and test instruments.',
    tokens: {
      lightFoundation: '#F3F5F8',
      darkFoundation: '#11141A',
      primarySurface: '#FFFFFF',
      secondarySurface: '#E4E8EF',
      mainTextOnLight: '#11141A',
      mutedTextOnLight: '#4B5565',
      mainTextOnDark: '#F3F5F8',
      mutedTextOnDark: '#9CA6B8',
      actionAccent: '#002EE6',
      interactiveHover: '#0022B3',
      primaryButtonText: '#FFFFFF',
      secondaryButtonBg: '#E4E8EF',
      secondaryButtonText: '#11141A',
      secondaryButtonHover: '#D3D9E4',
      textLinkOnLight: '#002EE6',
      textLinkOnDark: '#93C5FD',
      focusIndicatorLight: '#002EE6',
      focusIndicatorDark: '#60A5FA',
      borderSubtle: '#CBD2DD',
      semantic: {
        success: { bg: '#DCFCE7', text: '#166534', border: '#86EFAC' },
        warning: { bg: '#FEF3C7', text: '#92400E', border: '#FCD34D' },
        error: { bg: '#FEE2E2', text: '#991B1B', border: '#FCA5A5' },
        info: { bg: '#DBEAFE', text: '#1E3A8A', border: '#93C5FD' }
      }
    },
    neutralRamp: {
      '50': '#F9FAFC',
      '100': '#F3F5F8',
      '200': '#E4E8EF',
      '300': '#CBD2DD',
      '400': '#9CA6B8',
      '500': '#687387',
      '600': '#4B5565',
      '700': '#2F3744',
      '800': '#1C212B',
      '900': '#11141A',
      '950': '#090B0F'
    },
    surfaceDistribution: '60% Cool Mineral (#F3F5F8 / #FFFFFF) / 30% Anodized Graphite (#11141A) / 10% Electric Cobalt (#002EE6) action moments',
    intendedUsage: 'Modern industrial hardware aesthetic suitable for technical capability sections, DB-board showcases, and B2B commercial pages.',
    rationale: 'Adopts the Star-A emblem cobalt (#002EE6) directly as the high-voltage action accent while stripping away generic navy-on-blue monotony via neutral graphite.',
    potentialWeaknesses: '#002EE6 is highly saturated; overusing it on large backgrounds causes visual fatigue. Must stay restricted to CTAs, active tabs, and micro-indicators.',
    logoCoexistence: {
      onLightFoundation: 'Native match. #002EE6 Star-A matches the primary action accent identically; #02083D outline aligns cleanly with #11141A text.',
      onDarkFoundation: 'Mixed. On #11141A graphite, #002EE6 has low contrast (2.3:1) and #02083D stroke vanishes. Needs a light badge surface (#F3F5F8) or inverted white ring.'
    }
  },
  {
    id: 'palette-03',
    name: 'Deep Slate, Muted Teal & Warm Alabaster',
    slug: 'slate-teal-alabaster',
    direction: 'Coastal KwaZulu-Natal architectural clarity pairing deep mineral teal with warm alabaster and copper warmth.',
    tokens: {
      lightFoundation: '#F8F7F4',
      darkFoundation: '#0D2126',
      primarySurface: '#FFFFFF',
      secondarySurface: '#E9ECEA',
      mainTextOnLight: '#102124',
      mutedTextOnLight: '#495A5E',
      mainTextOnDark: '#F8F7F4',
      mutedTextOnDark: '#A6BCBF',
      actionAccent: '#0B5E5E',
      interactiveHover: '#084747',
      primaryButtonText: '#FFFFFF',
      secondaryButtonBg: '#E9ECEA',
      secondaryButtonText: '#102124',
      secondaryButtonHover: '#D8DFDC',
      textLinkOnLight: '#0B5E5E',
      textLinkOnDark: '#5EEAD4',
      focusIndicatorLight: '#0B5E5E',
      focusIndicatorDark: '#5EEAD4',
      borderSubtle: '#CFD6D3',
      semantic: {
        success: { bg: '#DCFCE7', text: '#14532D', border: '#86EFAC' },
        warning: { bg: '#FEF3C7', text: '#7C2D12', border: '#FDBA74' },
        error: { bg: '#FEE2E2', text: '#7F1D1D', border: '#FCA5A5' },
        info: { bg: '#E0F2FE', text: '#0C4A6E', border: '#7DD3FC' }
      }
    },
    neutralRamp: {
      '50': '#FCFCFA',
      '100': '#F8F7F4',
      '200': '#E9ECEA',
      '300': '#CFD6D3',
      '400': '#99A8A5',
      '500': '#647674',
      '600': '#495A5E',
      '700': '#2E4044',
      '800': '#1A2E33',
      '900': '#0D2126',
      '950': '#071418'
    },
    surfaceDistribution: '72% Warm Alabaster & White / 20% Deep Slate-Teal (#0D2126) / 8% Muted Teal (#0B5E5E)',
    intendedUsage: 'Residential + solar + compliance journeys needing calm trustworthiness without looking like every other blue electrician site.',
    rationale: 'Breaks free from standard electrical-blue clichés while remaining authoritative, calm, and unmistakably technical.',
    potentialWeaknesses: 'Noticeable hue distance between teal (#0B5E5E) and the Star-A emblem cobalt (#002EE6).',
    logoCoexistence: {
      onLightFoundation: 'Moderate tension: Star-A cobalt (#002EE6) clashes slightly with teal (#0B5E5E) unless the emblem sits inside a neutral #FFFFFF or #102124 frame.',
      onDarkFoundation: 'Poor without framing: #002EE6 on #0D2126 creates chromatic vibration and low stroke legibility. Requires a #FFFFFF badge container.'
    }
  },
  {
    id: 'palette-04',
    name: 'Midnight Indigo & Restrained Amber',
    slug: 'midnight-amber',
    direction: 'High-trust engineering midnight paired with copper-amber energy accents for power & solar clarity.',
    tokens: {
      lightFoundation: '#F5F4F0',
      darkFoundation: '#091526',
      primarySurface: '#FFFFFF',
      secondarySurface: '#E7E4DC',
      mainTextOnLight: '#0F172A',
      mutedTextOnLight: '#475569',
      mainTextOnDark: '#F5F4F0',
      mutedTextOnDark: '#A3B3C6',
      actionAccent: '#9A4409',
      interactiveHover: '#783406',
      primaryButtonText: '#FFFFFF',
      secondaryButtonBg: '#E7E4DC',
      secondaryButtonText: '#0F172A',
      secondaryButtonHover: '#D7D2C6',
      textLinkOnLight: '#0E3A6E',
      textLinkOnDark: '#FBBF24',
      focusIndicatorLight: '#9A4409',
      focusIndicatorDark: '#FBBF24',
      borderSubtle: '#CFCAC0',
      semantic: {
        success: { bg: '#DCFCE7', text: '#14532D', border: '#86EFAC' },
        warning: { bg: '#FEF3C7', text: '#78350F', border: '#F59E0B' },
        error: { bg: '#FEE2E2', text: '#7F1D1D', border: '#FCA5A5' },
        info: { bg: '#E0F2FE', text: '#0C4A6E', border: '#7DD3FC' }
      }
    },
    neutralRamp: {
      '50': '#FAF9F6',
      '100': '#F5F4F0',
      '200': '#E7E4DC',
      '300': '#CFCAC0',
      '400': '#9B968B',
      '500': '#69665E',
      '600': '#475569',
      '700': '#293548',
      '800': '#162235',
      '900': '#091526',
      '950': '#050C17'
    },
    surfaceDistribution: '62% Warm Putty & White / 30% Midnight Indigo (#091526) / 8% Restrained Copper-Amber (#9A4409 on light, #FBBF24 highlights on dark)',
    intendedUsage: 'Backup power, solar, and emergency fault-finding focal CTAs where warmth signals energy and responsiveness.',
    rationale: 'Standard bright amber (#F59E0B) fails WCAG AA with white text; darkening the primary button fill to deep burnt amber (#9A4409) passes AA/AAA while reserving luminous amber (#FBBF24) strictly for dark-mode highlights.',
    potentialWeaknesses: 'Must avoid drifting into generic construction-orange/yellow safety-vest aesthetics.',
    logoCoexistence: {
      onLightFoundation: 'Good. Cobalt Star-A acts as a cool complementary counterpoint to warm burnt amber (#9A4409).',
      onDarkFoundation: 'Requires white badge frame on #091526; #02083D outline merges into midnight background.'
    }
  },
  {
    id: 'palette-05',
    name: 'Charcoal & Mineral Concrete',
    slug: 'charcoal-mineral',
    direction: 'Architectural brutalism & clean-energy earth-continuity green over raw concrete neutrals.',
    tokens: {
      lightFoundation: '#F4F3EF',
      darkFoundation: '#141413',
      primarySurface: '#FFFFFF',
      secondarySurface: '#E5E3DC',
      mainTextOnLight: '#141413',
      mutedTextOnLight: '#52524E',
      mainTextOnDark: '#F4F3EF',
      mutedTextOnDark: '#AEADA6',
      actionAccent: '#14532D',
      interactiveHover: '#0E3B20',
      primaryButtonText: '#FFFFFF',
      secondaryButtonBg: '#E5E3DC',
      secondaryButtonText: '#141413',
      secondaryButtonHover: '#D4D1C8',
      textLinkOnLight: '#14532D',
      textLinkOnDark: '#86EFAC',
      focusIndicatorLight: '#14532D',
      focusIndicatorDark: '#86EFAC',
      borderSubtle: '#CCC9BF',
      semantic: {
        success: { bg: '#DCFCE7', text: '#14532D', border: '#86EFAC' },
        warning: { bg: '#FEF3C7', text: '#78350F', border: '#FCD34D' },
        error: { bg: '#FEE2E2', text: '#7F1D1D', border: '#FCA5A5' },
        info: { bg: '#E0F2FE', text: '#0C4A6E', border: '#7DD3FC' }
      }
    },
    neutralRamp: {
      '50': '#FAFAF8',
      '100': '#F4F3EF',
      '200': '#E5E3DC',
      '300': '#CCC9BF',
      '400': '#9A9890',
      '500': '#6E6D67',
      '600': '#52524E',
      '700': '#363633',
      '800': '#222220',
      '900': '#141413',
      '950': '#0A0A09'
    },
    surfaceDistribution: '70% Mineral Concrete & White / 24% Deep Charcoal (#141413) / 6% Earth-Green (#14532D)',
    intendedUsage: 'Architectural & solar-forward positioning emphasising sustainability, clean workmanship, and SANS safety.',
    rationale: 'Completely avoids blue saturation, differentiating Stardell immediately in a sea of blue-and-yellow local electrician websites.',
    potentialWeaknesses: 'Can feel overly eco/landscaping-oriented if imagery does not anchor it in heavy electrical switchgear and technical detail; creates visual friction with the cobalt Star-A.',
    logoCoexistence: {
      onLightFoundation: 'Visual tension: #002EE6 Star-A feels disconnected from warm charcoal and forest green unless treated as a legacy crest inside a monochrome seal.',
      onDarkFoundation: 'Poor without a white pill container; cobalt and charcoal lack contrast.'
    }
  },
  {
    id: 'palette-06',
    name: 'Cobalt Architectural Editorial',
    slug: 'cobalt-editorial',
    direction: 'Gallery-grade off-white editorial space with disciplined cobalt hairlines and deep ink contrast.',
    tokens: {
      lightFoundation: '#FAF9F6',
      darkFoundation: '#0A1628',
      primarySurface: '#FFFFFF',
      secondarySurface: '#EBF0F7',
      mainTextOnLight: '#0A1628',
      mutedTextOnLight: '#475569',
      mainTextOnDark: '#FAF9F6',
      mutedTextOnDark: '#A9B9D0',
      actionAccent: '#002EE6',
      interactiveHover: '#0020A3',
      primaryButtonText: '#FFFFFF',
      secondaryButtonBg: '#EBF0F7',
      secondaryButtonText: '#0A1628',
      secondaryButtonHover: '#D6E1F0',
      textLinkOnLight: '#002EE6',
      textLinkOnDark: '#93C5FD',
      focusIndicatorLight: '#002EE6',
      focusIndicatorDark: '#93C5FD',
      borderSubtle: '#D3DCE8',
      semantic: {
        success: { bg: '#DCFCE7', text: '#14532D', border: '#86EFAC' },
        warning: { bg: '#FEF3C7', text: '#78350F', border: '#FCD34D' },
        error: { bg: '#FEE2E2', text: '#7F1D1D', border: '#FCA5A5' },
        info: { bg: '#EBF0F7', text: '#0020A3', border: '#93C5FD' }
      }
    },
    neutralRamp: {
      '50': '#FFFFFF',
      '100': '#FAF9F6',
      '200': '#EBF0F7',
      '300': '#D3DCE8',
      '400': '#94A3B8',
      '500': '#64748B',
      '600': '#475569',
      '700': '#26354D',
      '800': '#14233C',
      '900': '#0A1628',
      '950': '#050C18'
    },
    surfaceDistribution: '78% Warm Gallery White (#FAF9F6 / #FFFFFF) / 14% Deep Ink (#0A1628) / 8% Cobalt (#002EE6) & Pale Mist (#EBF0F7)',
    intendedUsage: 'High-craft editorial direction directly elevating Stardell’s existing cobalt/navy DNA into a disciplined design system.',
    rationale: 'Preserves full continuity with the existing Star-A mark (#002EE6) while eliminating heavy gradient fills and replacing them with generous off-white breathing room.',
    potentialWeaknesses: 'If whitespace and typography scale are weak, a blue-on-white editorial palette can easily regress into looking like a generic template.',
    logoCoexistence: {
      onLightFoundation: 'Exceptional. #002EE6 Star-A and #0A1628 ink share exact chromatic DNA.',
      onDarkFoundation: 'Requires a #FFFFFF or #FAF9F6 badge enclosure when placed on #0A1628 footer/dark bands.'
    }
  },
  {
    id: 'palette-07',
    name: 'Smoked Bronze & Deep Petrol',
    slug: 'petrol-bronze',
    direction: 'Material-driven engineering palette referencing copper busbars, earthing conductors, and deep petrol switchgear.',
    tokens: {
      lightFoundation: '#F5F3EE',
      darkFoundation: '#0D1F2D',
      primarySurface: '#FFFFFF',
      secondarySurface: '#E8E3D9',
      mainTextOnLight: '#10202B',
      mutedTextOnLight: '#4D5A63',
      mainTextOnDark: '#F5F3EE',
      mutedTextOnDark: '#A6B7C4',
      actionAccent: '#8F3F12',
      interactiveHover: '#6F2F0B',
      primaryButtonText: '#FFFFFF',
      secondaryButtonBg: '#E8E3D9',
      secondaryButtonText: '#10202B',
      secondaryButtonHover: '#D9D2C4',
      textLinkOnLight: '#0E436B',
      textLinkOnDark: '#FDBA74',
      focusIndicatorLight: '#8F3F12',
      focusIndicatorDark: '#FDBA74',
      borderSubtle: '#CFC8BA',
      semantic: {
        success: { bg: '#DCFCE7', text: '#14532D', border: '#86EFAC' },
        warning: { bg: '#FEF3C7', text: '#78350F', border: '#FCD34D' },
        error: { bg: '#FEE2E2', text: '#7F1D1D', border: '#FCA5A5' },
        info: { bg: '#E0F2FE', text: '#0C4A6E', border: '#7DD3FC' }
      }
    },
    neutralRamp: {
      '50': '#FAF9F5',
      '100': '#F5F3EE',
      '200': '#E8E3D9',
      '300': '#CFC8BA',
      '400': '#9B9589',
      '500': '#696963',
      '600': '#4D5A63',
      '700': '#2C3D49',
      '800': '#192C3B',
      '900': '#0D1F2D',
      '950': '#07121A'
    },
    surfaceDistribution: '65% Warm Stone (#F5F3EE / #FFFFFF) / 27% Deep Petrol (#0D1F2D) / 8% Burnished Copper-Bronze (#8F3F12)',
    intendedUsage: 'Bespoke architectural contracting & commercial fit-outs where craftsmanship and earthing/copper materiality matter.',
    rationale: 'Copper/bronze directly references electrical conductivity and earthing installations while pairing naturally with deep petrol blue.',
    potentialWeaknesses: 'Subdued bronze can feel understated for urgent residential fault-finding unless paired with clear action hierarchy.',
    logoCoexistence: {
      onLightFoundation: 'Acceptable when framed cleanly in header, though #002EE6 cobalt looks cooler/brighter than the warm bronze CTA.',
      onDarkFoundation: 'Requires white container tile on #0D1F2D.'
    }
  },
  {
    id: 'palette-08',
    name: 'Obsidian & Signal Cyan',
    slug: 'obsidian-signal-cyan',
    direction: 'Dark-forward instrumentation and diagnostic clarity suited for industrial/commercial power systems.',
    tokens: {
      lightFoundation: '#F8FAFC',
      darkFoundation: '#0A0F14',
      primarySurface: '#FFFFFF',
      secondarySurface: '#E2E8F0',
      mainTextOnLight: '#0A0F14',
      mutedTextOnLight: '#475569',
      mainTextOnDark: '#F8FAFC',
      mutedTextOnDark: '#94A3B8',
      actionAccent: '#0369A1',
      interactiveHover: '#075985',
      primaryButtonText: '#FFFFFF',
      secondaryButtonBg: '#E2E8F0',
      secondaryButtonText: '#0A0F14',
      secondaryButtonHover: '#CBD5E1',
      textLinkOnLight: '#0369A1',
      textLinkOnDark: '#38BDF8',
      focusIndicatorLight: '#0369A1',
      focusIndicatorDark: '#38BDF8',
      borderSubtle: '#CBD5E1',
      semantic: {
        success: { bg: '#DCFCE7', text: '#14532D', border: '#86EFAC' },
        warning: { bg: '#FEF3C7', text: '#78350F', border: '#FCD34D' },
        error: { bg: '#FEE2E2', text: '#7F1D1D', border: '#FCA5A5' },
        info: { bg: '#E0F2FE', text: '#0C4A6E', border: '#38BDF8' }
      }
    },
    neutralRamp: {
      '50': '#F8FAFC',
      '100': '#F1F5F9',
      '200': '#E2E8F0',
      '300': '#CBD5E1',
      '400': '#94A3B8',
      '500': '#64748B',
      '600': '#475569',
      '700': '#334155',
      '800': '#1E293B',
      '900': '#0A0F14',
      '950': '#05080B'
    },
    surfaceDistribution: '50% Obsidian Dark (#0A0F14) / 42% Clean Lab White (#F8FAFC / #FFFFFF) / 8% Signal Cyan-Blue (#0369A1 / #38BDF8)',
    intendedUsage: 'Dark-hero architectural & technical specification bands alternating with crisp white diagnostic forms.',
    rationale: 'Uses #0369A1 on light surfaces so white button labels achieve >5.8:1 contrast, while unlocking #38BDF8 luminous cyan exclusively for dark-mode telemetry & focus rings.',
    potentialWeaknesses: 'High risk of drifting toward generic SaaS/AI dark-mode aesthetics if glow effects or neon gradients are introduced.',
    logoCoexistence: {
      onLightFoundation: 'Works well; #002EE6 complements #0369A1 cleanly.',
      onDarkFoundation: 'Fails directly on #0A0F14; requires a white/light containment tile in dark footers/headers.'
    }
  }
];

// Calculate exact WCAG contrast ratios for every palette
const enriched = palettes.map(p => {
  const t = p.tokens;
  const pairs = [
    ['mainTextOnLight_vs_lightFoundation', t.mainTextOnLight, t.lightFoundation, false],
    ['mainTextOnLight_vs_primarySurface', t.mainTextOnLight, t.primarySurface, false],
    ['mainTextOnLight_vs_secondarySurface', t.mainTextOnLight, t.secondarySurface, false],
    ['mainTextOnDark_vs_darkFoundation', t.mainTextOnDark, t.darkFoundation, false],
    ['mutedTextOnLight_vs_lightFoundation', t.mutedTextOnLight, t.lightFoundation, false],
    ['mutedTextOnLight_vs_primarySurface', t.mutedTextOnLight, t.primarySurface, false],
    ['mutedTextOnLight_vs_secondarySurface', t.mutedTextOnLight, t.secondarySurface, false],
    ['mutedTextOnDark_vs_darkFoundation', t.mutedTextOnDark, t.darkFoundation, false],
    ['primaryButtonText_vs_actionAccent', t.primaryButtonText, t.actionAccent, false],
    ['primaryButtonText_vs_interactiveHover', t.primaryButtonText, t.interactiveHover, false],
    ['secondaryButtonText_vs_secondaryButtonBg', t.secondaryButtonText, t.secondaryButtonBg, false],
    ['textLinkOnLight_vs_lightFoundation', t.textLinkOnLight, t.lightFoundation, false],
    ['textLinkOnDark_vs_darkFoundation', t.textLinkOnDark, t.darkFoundation, false],
    ['focusIndicatorLight_vs_lightFoundation', t.focusIndicatorLight, t.lightFoundation, true],
    ['focusIndicatorDark_vs_darkFoundation', t.focusIndicatorDark, t.darkFoundation, true],
    ['starACobalt_vs_lightFoundation', '#002EE6', t.lightFoundation, true],
    ['starACobalt_vs_darkFoundation', '#002EE6', t.darkFoundation, true]
  ];
  const wcagContrast = {};
  for (const [key, fg, bg, isUI] of pairs) {
    const ratio = contrastRatio(fg, bg);
    wcagContrast[key] = {
      foreground: fg,
      background: bg,
      ratio,
      rating: wcagLevel(ratio, isUI)
    };
  }
  return { ...p, wcagContrast };
});

fs.writeFileSync('design-research/palettes.json', JSON.stringify({ generatedAt: '2026-12-05', palettes: enriched }, null, 2));
console.log('Wrote design-research/palettes.json');

// Generate static palette test pages: design-research/palettes/palette-01.html .. 08.html
const starASvg = `<svg viewBox="0 0 200 192" class="emblem" aria-label="Stardell Electrical Emblem">
  <polygon points="100,6 124,74 195,74 138,116 159,185 100,143 41,185 62,116 5,74 76,74" fill="#002EE6" stroke="#02083D" stroke-width="6" stroke-linejoin="miter"/>
  <path d="M100 54 L63 148 L80 148 L89 124 L111 124 L120 148 L137 148 Z M94 109 L100 91 L106 109 Z" fill="#FFFFFF" stroke="#02083D" stroke-width="3.5" stroke-linejoin="miter"/>
</svg>`;

for (const p of enriched) {
  const t = p.tokens;
  const rows = Object.entries(p.wcagContrast).map(([k, v]) => `
    <tr>
      <td><code>${k}</code></td>
      <td><span class="swatch-inline" style="background:${v.foreground}"></span>${v.foreground}</td>
      <td><span class="swatch-inline" style="background:${v.background}"></span>${v.background}</td>
      <td><strong>${v.ratio}:1</strong></td>
      <td><span class="badge ${v.rating === 'FAIL' ? 'badge-fail' : 'badge-pass'}">${v.rating}</span></td>
    </tr>
  `).join('');

  const rampHtml = Object.entries(p.neutralRamp).map(([step, hex]) => `
    <div class="ramp-chip">
      <div class="ramp-color" style="background:${hex}; border:1px solid ${t.borderSubtle}"></div>
      <div class="ramp-meta"><strong>${step}</strong><span>${hex}</span></div>
    </div>
  `).join('');

  const html = `<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${p.id.toUpperCase()}: ${p.name} — Stardell Colour Lab</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Instrument+Sans:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&family=Space+Grotesk:wght@500;700&display=swap" rel="stylesheet">
  <style>
    :root {
      --light-bg: ${t.lightFoundation};
      --dark-bg: ${t.darkFoundation};
      --surface-1: ${t.primarySurface};
      --surface-2: ${t.secondarySurface};
      --text-light: ${t.mainTextOnLight};
      --muted-light: ${t.mutedTextOnLight};
      --text-dark: ${t.mainTextOnDark};
      --muted-dark: ${t.mutedTextOnDark};
      --accent: ${t.actionAccent};
      --accent-hover: ${t.interactiveHover};
      --btn-text: ${t.primaryButtonText};
      --sec-bg: ${t.secondaryButtonBg};
      --sec-text: ${t.secondaryButtonText};
      --sec-hover: ${t.secondaryButtonHover};
      --link-light: ${t.textLinkOnLight};
      --link-dark: ${t.textLinkOnDark};
      --focus-light: ${t.focusIndicatorLight};
      --focus-dark: ${t.focusIndicatorDark};
      --border: ${t.borderSubtle};
    }
    * { box-sizing: border-box; }
    body {
      margin: 0;
      background: var(--light-bg);
      color: var(--text-light);
      font-family: 'Instrument Sans', system-ui, sans-serif;
      line-height: 1.55;
    }
    .wrap { max-width: 1280px; margin: 0 auto; padding: 36px 28px; }
    header.topbar {
      background: var(--surface-1);
      border-bottom: 1px solid var(--border);
      padding: 16px 28px;
      display: flex; align-items: center; justify-content: space-between; gap: 20px;
    }
    .brand { display: flex; align-items: center; gap: 12px; }
    .emblem { width: 38px; height: 38px; display: block; }
    .eyebrow {
      font-family: 'JetBrains Mono', monospace;
      font-size: 11px; text-transform: uppercase; letter-spacing: 0.14em;
      color: var(--muted-light);
    }
    h1, h2, h3 { font-family: 'Space Grotesk', sans-serif; margin: 0; letter-spacing: -0.025em; }
    h1 { font-size: clamp(2.4rem, 5.2vw, 4.2rem); line-height: 1.02; max-width: 16ch; }
    h2 { font-size: 1.75rem; line-height: 1.15; }
    h3 { font-size: 1.15rem; }
    .hero { display: grid; grid-template-columns: 1.35fr 0.95fr; gap: 36px; align-items: end; padding: 48px 0 36px; border-bottom: 1px solid var(--border); }
    .lead { font-size: 1.0625rem; color: var(--muted-light); max-width: 58ch; margin: 18px 0 26px; }
    .actions { display: flex; flex-wrap: wrap; gap: 12px; align-items: center; }
    .btn-primary {
      background: var(--accent); color: var(--btn-text); border: 0;
      padding: 13px 22px; font-weight: 600; font-size: 0.9375rem; border-radius: 6px; cursor: pointer;
    }
    .btn-primary:hover { background: var(--accent-hover); }
    .btn-primary:focus-visible, .btn-secondary:focus-visible, input:focus-visible, select:focus-visible {
      outline: 3px solid var(--focus-light); outline-offset: 2px;
    }
    .btn-secondary {
      background: var(--sec-bg); color: var(--sec-text); border: 1px solid var(--border);
      padding: 13px 20px; font-weight: 600; font-size: 0.9375rem; border-radius: 6px; cursor: pointer;
    }
    .btn-secondary:hover { background: var(--sec-hover); }
    .link-light { color: var(--link-light); font-weight: 600; text-underline-offset: 4px; }
    .focus-demo { outline: 3px solid var(--focus-light); outline-offset: 3px; }
    .grid-3 { display: grid; grid-template-columns: repeat(3, 1fr); gap: 18px; margin-top: 28px; }
    .card { background: var(--surface-1); border: 1px solid var(--border); padding: 22px; border-radius: 8px; }
    .card-muted { background: var(--surface-2); border: 1px solid var(--border); padding: 22px; border-radius: 8px; }
    .card p, .card-muted p { color: var(--muted-light); font-size: 0.9375rem; margin: 10px 0 0; }
    .dark-band { background: var(--dark-bg); color: var(--text-dark); padding: 42px 0; margin-top: 36px; }
    .dark-band p { color: var(--muted-dark); }
    .dark-band a { color: var(--link-dark); font-weight: 600; }
    .coexistence { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; margin-top: 22px; }
    .logo-box { padding: 20px; border-radius: 8px; display: flex; align-items: center; gap: 16px; }
    .logo-box.light { background: var(--surface-1); color: var(--text-light); border: 1px solid var(--border); }
    .logo-box.dark { background: var(--dark-bg); color: var(--text-dark); border: 1px solid rgba(255,255,255,0.16); }
    .logo-pill { background: #FFFFFF; padding: 8px; border-radius: 8px; display: inline-flex; }
    .form-panel { background: var(--surface-1); border: 1px solid var(--border); padding: 26px; border-radius: 8px; margin-top: 28px; display: grid; grid-template-columns: 1fr 1fr; gap: 18px; }
    label { display: block; font-size: 0.78rem; font-weight: 700; text-transform: uppercase; letter-spacing: 0.08em; margin-bottom: 6px; }
    input, select { width: 100%; padding: 11px 13px; border: 1px solid var(--border); border-radius: 6px; background: var(--light-bg); color: var(--text-light); font-size: 0.9375rem; }
    .semantics { display: grid; grid-template-columns: repeat(4, 1fr); gap: 12px; margin-top: 18px; }
    .sem-pill { padding: 10px 14px; border-radius: 6px; font-size: 0.85rem; font-weight: 600; border: 1px solid; }
    .ramp { display: grid; grid-template-columns: repeat(11, 1fr); gap: 8px; margin-top: 18px; }
    .ramp-color { height: 42px; border-radius: 5px; }
    .ramp-meta { font-size: 11px; margin-top: 5px; display: flex; flex-direction: column; font-family: 'JetBrains Mono', monospace; }
    table { width: 100%; border-collapse: collapse; margin-top: 20px; font-size: 0.85rem; background: var(--surface-1); border: 1px solid var(--border); }
    th, td { text-align: left; padding: 9px 12px; border-bottom: 1px solid var(--border); }
    .swatch-inline { display: inline-block; width: 12px; height: 12px; border-radius: 2px; border: 1px solid rgba(0,0,0,0.2); vertical-align: middle; margin-right: 6px; }
    .badge { padding: 2px 7px; border-radius: 4px; font-size: 11px; font-weight: 700; }
    .badge-pass { background: #DCFCE7; color: #14532D; }
    .badge-fail { background: #FEE2E2; color: #7F1D1D; }
    @media (max-width: 820px) {
      .hero, .grid-3, .coexistence, .form-panel, .semantics { grid-template-columns: 1fr; }
      .ramp { grid-template-columns: repeat(4, 1fr); }
    }
  </style>
</head>
<body>
  <header class="topbar">
    <div class="brand">
      ${starASvg}
      <div>
        <strong style="display:block;font-size:1rem;">STARDELL ELECTRICAL</strong>
        <span class="eyebrow">${p.id} · ${p.name}</span>
      </div>
    </div>
    <div class="actions">
      <a href="#services" class="link-light">Services</a>
      <button class="btn-secondary">031 464 5099</button>
      <button class="btn-primary">Request Quote</button>
    </div>
  </header>

  <main class="wrap">
    <section class="hero">
      <div>
        <span class="eyebrow">Queensburgh · Malvern · KZN</span>
        <h1>Electrical engineering built for lasting safety.</h1>
        <p class="lead">${p.direction} Distribution board upgrades, Certificates of Compliance, commercial maintenance, earthing and lightning protection, and brand-new solar and backup installations.</p>
        <div class="actions">
          <button class="btn-primary">Request a Quotation</button>
          <button class="btn-secondary">Inspect Compliance (CoC)</button>
          <button class="btn-primary focus-demo">Focus Ring State</button>
          <a href="#wcag" class="link-light">View WCAG Matrix →</a>
        </div>
      </div>
      <div class="card-muted">
        <span class="eyebrow">Surface Distribution</span>
        <h3 style="margin-top:8px;">${p.surfaceDistribution}</h3>
        <p><strong>Rationale:</strong> ${p.rationale}</p>
        <p><strong>Potential risk:</strong> ${p.potentialWeaknesses}</p>
      </div>
    </section>

    <section id="services" class="grid-3">
      <article class="card">
        <span class="eyebrow">01 · Compliance</span>
        <h3 style="margin-top:8px;">Electrical Certificates of Compliance</h3>
        <p>Full SANS installation testing, earth continuity verification, and remedial distribution board repairs for property transfers.</p>
      </article>
      <article class="card">
        <span class="eyebrow">02 · Solar &amp; Backup</span>
        <h3 style="margin-top:8px;">Brand-New Solar &amp; Inverter Integration</h3>
        <p>Installation of brand-new solar equipment, inverters, and generator changeovers only. Pre-owned equipment is not installed.</p>
      </article>
      <article class="card-muted">
        <span class="eyebrow">03 · Commercial</span>
        <h3 style="margin-top:8px;">Industrial &amp; Commercial Maintenance</h3>
        <p>Three-phase distribution, fault diagnostics, earthing &amp; lightning protection systems for KZN premises.</p>
      </article>
    </section>

    <section class="coexistence">
      <div class="logo-box light">
        ${starASvg}
        <div>
          <strong>Star-A Coexistence on Light Surface (${t.primarySurface})</strong>
          <div style="font-size:0.88rem;color:var(--muted-light);margin-top:4px;">${p.logoCoexistence.onLightFoundation}</div>
        </div>
      </div>
      <div class="logo-box dark">
        ${starASvg}
        <span class="logo-pill" title="Framed fallback">${starASvg}</span>
        <div>
          <strong>Star-A Direct vs Framed on Dark (${t.darkFoundation})</strong>
          <div style="font-size:0.88rem;color:var(--muted-dark);margin-top:4px;">${p.logoCoexistence.onDarkFoundation}</div>
        </div>
      </div>
    </section>

    <section class="form-panel">
      <div>
        <label for="f1">Property Suburb *</label>
        <input id="f1" type="text" value="Queensburgh / Malvern" />
      </div>
      <div>
        <label for="f2">Service Family *</label>
        <select id="f2">
          <option>Electrical Certificate of Compliance (CoC)</option>
          <option>New Solar Equipment Installation (New Only)</option>
          <option>DB Board Upgrade &amp; Fault Finding</option>
        </select>
      </div>
      <div style="grid-column:1 / -1;">
        <div class="semantics">
          <div class="sem-pill" style="background:${t.semantic.success.bg};color:${t.semantic.success.text};border-color:${t.semantic.success.border}">Success: CoC Ready</div>
          <div class="sem-pill" style="background:${t.semantic.warning.bg};color:${t.semantic.warning.text};border-color:${t.semantic.warning.border}">Warning: New Solar Only</div>
          <div class="sem-pill" style="background:${t.semantic.error.bg};color:${t.semantic.error.text};border-color:${t.semantic.error.border}">Error: Earth Fault Trip</div>
          <div class="sem-pill" style="background:${t.semantic.info.bg};color:${t.semantic.info.text};border-color:${t.semantic.info.border}">Info: KZN Call-Out</div>
        </div>
      </div>
    </section>

    <section style="margin-top:32px;">
      <span class="eyebrow">11-Step Neutral Ramp</span>
      <div class="ramp">${rampHtml}</div>
    </section>
  </main>

  <section class="dark-band">
    <div class="wrap" style="padding-top:0;padding-bottom:0;display:flex;justify-content:space-between;align-items:center;gap:24px;flex-wrap:wrap;">
      <div>
        <span class="eyebrow" style="color:var(--muted-dark);">Dark Foundation Band · ${t.darkFoundation}</span>
        <h2 style="margin-top:6px;">Stardell Electrical · Factory 2, 59 Carrick Road</h2>
        <p style="margin:8px 0 0;">Dark-surface body text contrast and <a href="#wcag">dark-surface link legibility</a> tested under realistic copy density.</p>
      </div>
      <button class="btn-primary" style="outline:3px solid var(--focus-dark);outline-offset:3px;">Dark Focus State</button>
    </div>
  </section>

  <section id="wcag" class="wrap">
    <span class="eyebrow">Calculated WCAG 2.1 Contrast Ratios</span>
    <table>
      <thead><tr><th>Token Pair</th><th>Foreground</th><th>Background</th><th>Ratio</th><th>WCAG</th></tr></thead>
      <tbody>${rows}</tbody>
    </table>
  </section>
</body>
</html>`;

  fs.writeFileSync(`design-research/palettes/${p.id}.html`, html);
}
console.log('Generated palette-01.html .. palette-08.html');
