import * as React from 'react';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import type { ImageAsset } from '@/data/services';
import '@/styles/morph-showcase.css';

export interface ServiceHighlight {
  value: string;
  label: string;
  restOnly?: boolean;
}

export interface ServiceMorphShowcaseProps {
  title: string;
  subtitle: string;
  description: string;
  highlights: ServiceHighlight[];
  scenes: ImageAsset[];
  actionLabel?: string;
  onAction?: () => void;
  open?: boolean;
  width?: string;
  height?: string;
  className?: string;
}

const clamp01 = (x: number) => (x < 0 ? 0 : x > 1 ? 1 : x);
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const seg = (x: number, a: number, b: number) => {
  const t = clamp01((x - a) / (b - a));
  return t * t * (3 - 2 * t);
};
function springStep(x: number, v: number, target: number, omega: number, dt: number) {
  const d = x - target;
  const c = v + omega * d;
  const e = Math.exp(-omega * dt);
  return [target + (d + c * dt) * e, (c - omega * (d + c * dt)) * e] as const;
}
function ringOffset(j: number, s: number, n: number) {
  const k = j + n * Math.round((s - j) / n);
  return k - s;
}
const lead = (p: number, k: number) => 1 - Math.pow(1 - clamp01(p), k);
function inkCut(y: number, h: number, fb: number): [number, number] {
  const cut = Math.min(Math.max(fb - y, 0), h);
  return [h - cut, cut];
}

type Box = { x: number; y: number; w: number; h: number };
type Geo = {
  frame: [Box, Box];
  title: [Box, Box];
  subtitle: [Box, Box];
  btn: [Box, Box];
  highlights: [Box, Box][];
  dividers: Box[];
  synopsis: Box;
};

const R_OUT = 26;
const INSET = 9;
const R_IN = R_OUT - INSET;
const OMEGA = 7.5;

/**
 * Adapted Stardell ServiceMorphShowcase component.
 * Morphs cleanly between a dark full-bleed architectural scene and a light
 * framed studio inspection view with multi-scene carousel controls.
 */
export function ServiceMorphShowcase({
  title,
  subtitle,
  description,
  highlights,
  scenes,
  actionLabel = 'Explore Service',
  onAction,
  open,
  width = '100%',
  height = 'clamp(480px, 64vh, 560px)',
  className = '',
}: ServiceMorphShowcaseProps) {
  const cardRef = React.useRef<HTMLDivElement>(null);
  const ghostA = React.useRef<HTMLDivElement>(null);
  const ghostB = React.useRef<HTMLDivElement>(null);

  const frameRef = React.useRef<HTMLDivElement>(null);
  const scrimRef = React.useRef<HTMLDivElement>(null);
  const ctlRef = React.useRef<HTMLDivElement>(null);
  const titleRef = React.useRef<HTMLDivElement>(null);
  const subtitleRef = React.useRef<HTMLDivElement>(null);
  const btnRef = React.useRef<HTMLButtonElement>(null);
  const btnShadowRef = React.useRef<HTMLDivElement>(null);
  const glassRef = React.useRef<HTMLSpanElement>(null);
  const solidRef = React.useRef<HTMLSpanElement>(null);
  const labelLRef = React.useRef<HTMLSpanElement>(null);
  const labelDRef = React.useRef<HTMLSpanElement>(null);
  const synRef = React.useRef<HTMLParagraphElement>(null);
  const slidesRef = React.useRef<(HTMLImageElement | null)[]>([]);
  const statsRef = React.useRef<(HTMLDivElement | null)[]>([]);
  const dividersRef = React.useRef<(HTMLDivElement | null)[]>([]);

  const geo = React.useRef<Geo | null>(null);
  const anim = React.useRef({ m: 0, mv: 0, s: 0, sv: 0, raf: 0, last: 0, reduced: false });
  const target = React.useRef({ m: 0, s: 0 });

  const [hovered, setHovered] = React.useState(false);
  const [focusOpen, setFocusOpen] = React.useState(false);
  const [tapped, setTapped] = React.useState(false);
  const [index, setIndex] = React.useState(0);

  // Reset carousel index when featured service changes
  React.useEffect(() => {
    setIndex(0);
    anim.current.s = 0;
    anim.current.sv = 0;
    target.current.s = 0;
  }, [title]);

  const isOpen = open ?? (hovered || focusOpen || tapped);
  const n = Math.max(scenes.length, 1);
  const shownHighlights = highlights.filter((h) => !h.restOnly);

  const draw = React.useCallback(() => {
    const g = geo.current;
    const card = cardRef.current;
    if (!g || !card) return;
    const { s } = anim.current;
    const m = seg(anim.current.m, 0, 1);
    const mf = lead(m, 1.5);
    const mt = lead(m, 2.4);
    const mb = lead(m, 3);

    const at = (p: [Box, Box], k: number): Box => ({
      x: lerp(p[0].x, p[1].x, k),
      y: lerp(p[0].y, p[1].y, k),
      w: lerp(p[0].w, p[1].w, k),
      h: lerp(p[0].h, p[1].h, k),
    });
    const place = (el: HTMLElement | null, b: Box) => {
      if (el) el.style.transform = `translate3d(${b.x}px,${b.y}px,0)`;
    };
    const ink = (el: HTMLElement | null, b: Box, fb: number) => {
      if (!el) return;
      const c = inkCut(b.y, b.h, fb);
      const l = el.children[0] as HTMLElement | undefined;
      const d = el.children[1] as HTMLElement | undefined;
      if (l) l.style.clipPath = `inset(0 -40px ${c[0]}px -40px)`;
      if (d) d.style.clipPath = `inset(${c[1]}px -40px 0 -40px)`;
    };

    const f = at(g.frame, mf);
    const fb = f.y + f.h;
    if (frameRef.current) {
      place(frameRef.current, f);
      frameRef.current.style.width = `${f.w}px`;
      frameRef.current.style.height = `${f.h}px`;
      frameRef.current.style.borderRadius = `${lerp(R_OUT + 1, R_IN, mf)}px`;
    }
    if (scrimRef.current) {
      scrimRef.current.style.opacity = String(1 - seg(m, 0.65, 0.94));
    }
    const ctl = seg(m, 0.88, 1);
    if (ctlRef.current) {
      ctlRef.current.style.opacity = String(ctl);
      ctlRef.current.style.pointerEvents = ctl > 0.6 ? 'auto' : 'none';
    }
    slidesRef.current.forEach((img, j) => {
      if (!img) return;
      const o = ringOffset(j, s, n);
      const near = Math.abs(o) < 0.999;
      img.style.transform = `translate3d(${near ? o * f.w : 2 * f.w}px,0,0)`;
      img.style.visibility = near ? 'visible' : 'hidden';
    });

    const t = at(g.title, mt);
    if (titleRef.current) {
      place(titleRef.current, t);
      titleRef.current.style.width = `${t.w + 2}px`;
      titleRef.current.style.fontSize = `${lerp(22, 26, mt)}px`;
      ink(titleRef.current, t, fb);
    }
    const sub = at(g.subtitle, mt);
    if (subtitleRef.current) {
      place(subtitleRef.current, sub);
      subtitleRef.current.style.width = `${sub.w + 2}px`;
      ink(subtitleRef.current, sub, fb);
    }

    const b = at(g.btn, mb);
    const cut = inkCut(b.y, b.h, fb);
    if (btnRef.current) {
      place(btnRef.current, b);
      btnRef.current.style.width = `${b.w}px`;
      btnRef.current.style.height = `${b.h}px`;
    }
    if (btnShadowRef.current) {
      place(btnShadowRef.current, b);
      btnShadowRef.current.style.width = `${b.w}px`;
      btnShadowRef.current.style.height = `${b.h}px`;
      btnShadowRef.current.style.opacity = String(cut[1] / Math.max(b.h, 1));
    }
    const topClip = `inset(0 0 ${cut[0]}px 0)`;
    const bottomClip = `inset(${cut[1]}px 0 0 0)`;
    if (glassRef.current) glassRef.current.style.clipPath = topClip;
    if (labelLRef.current) labelLRef.current.style.clipPath = topClip;
    if (solidRef.current) solidRef.current.style.clipPath = bottomClip;
    if (labelDRef.current) labelDRef.current.style.clipPath = bottomClip;

    g.highlights.forEach((pair, i) => {
      const el = statsRef.current[i];
      if (!el) return;
      const r = at(pair, m);
      place(el, r);
      el.style.width = `${r.w + 2}px`;
      el.style.opacity = String(highlights[i]?.restOnly ? 1 - seg(m, 0, 0.25) : 1);
      ink(el, r, fb);
    });

    g.dividers.forEach((d, i) => {
      const el = dividersRef.current[i];
      if (!el) return;
      place(el, d);
      el.style.height = `${d.h}px`;
      el.style.opacity = String(1 - seg(m, 0, 0.2));
    });

    const syn = seg(m, 0.82, 1);
    if (synRef.current) {
      synRef.current.style.transform = `translate3d(${g.synopsis.x}px,${
        g.synopsis.y + (1 - syn) * 8
      }px,0)`;
      synRef.current.style.width = `${g.synopsis.w}px`;
      synRef.current.style.opacity = String(syn);
    }
  }, [highlights, n]);

  const measure = React.useCallback(() => {
    const card = cardRef.current;
    const A = ghostA.current;
    const B = ghostB.current;
    if (!card || !A || !B) return;

    const cr = card.getBoundingClientRect();
    const r = (el: Element | null): Box => {
      if (!el) return { x: 0, y: 0, w: 0, h: 0 };
      const q = el.getBoundingClientRect();
      return { x: q.left - cr.left, y: q.top - cr.top, w: q.width, h: q.height };
    };
    const q = (root: HTMLElement, sel: string) => root.querySelector(sel);
    const qa = (root: HTMLElement, sel: string) => Array.from(root.querySelectorAll(sel));

    const statsA = qa(A, '.sm-gs').map(r);
    const statsB = qa(B, '.sm-gs').map(r);
    let bi = 0;
    const pairs: [Box, Box][] = statsA.map((sa, i) => {
      if (highlights[i]?.restOnly) {
        const prev = statsB[Math.max(bi - 1, 0)] || sa;
        const prevA = statsA[Math.max(i - 1, 0)];
        return [sa, { x: prev.x + (sa.x - prevA.x), y: prev.y, w: sa.w, h: sa.h }];
      }
      const sb = statsB[bi++] || sa;
      return [sa, sb];
    });

    geo.current = {
      frame: [{ x: -1, y: -1, w: cr.width + 2, h: cr.height + 2 }, r(q(B, '.sm-gframe'))],
      title: [r(q(A, '.sm-t')), r(q(B, '.sm-t'))],
      subtitle: [r(q(A, '.sm-a')), r(q(B, '.sm-a'))],
      btn: [r(q(A, '.sm-gbtn')), r(q(B, '.sm-gbtn'))],
      highlights: pairs,
      dividers: qa(A, '.sm-gdiv').map(r),
      synopsis: r(q(B, '.sm-syn')),
    };
    draw();
  }, [draw, highlights]);

  const kick = React.useCallback(() => {
    const st = anim.current;
    if (st.raf) return;
    st.last = 0;
    const step = (now: number) => {
      const dt = st.last ? Math.min((now - st.last) / 1000, 1 / 30) : 1 / 60;
      st.last = now;
      const tg = target.current;
      if (st.reduced) {
        st.m = tg.m;
        st.mv = 0;
        st.s = tg.s;
        st.sv = 0;
      } else {
        const mm = springStep(st.m, st.mv, tg.m, OMEGA, dt);
        st.m = mm[0];
        st.mv = mm[1];
        const ss = springStep(st.s, st.sv, tg.s, 7.5, dt);
        st.s = ss[0];
        st.sv = ss[1];
      }
      const settled =
        Math.abs(st.m - tg.m) < 5e-4 &&
        Math.abs(st.mv) < 5e-3 &&
        Math.abs(st.s - tg.s) < 5e-4 &&
        Math.abs(st.sv) < 5e-3;
      if (settled) {
        st.m = tg.m;
        st.mv = 0;
        st.s = tg.s;
        st.sv = 0;
      }
      draw();
      st.raf = settled ? 0 : requestAnimationFrame(step);
    };
    st.raf = requestAnimationFrame(step);
  }, [draw]);

  React.useEffect(() => {
    target.current.m = isOpen ? 1 : 0;
    kick();
  }, [isOpen, kick]);

  React.useEffect(() => {
    target.current.s = index;
    kick();
  }, [index, kick]);

  React.useLayoutEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onMq = () => {
      anim.current.reduced = mq.matches;
    };
    onMq();
    mq.addEventListener('change', onMq);

    if (open) {
      anim.current.m = 1;
      target.current.m = 1;
    }
    measure();

    const ro = new ResizeObserver(() => measure());
    if (cardRef.current) ro.observe(cardRef.current);
    [ghostA.current, ghostB.current].forEach((gh) => {
      gh?.querySelectorAll('.sm-t,.sm-a,.sm-gbtn,.sm-gs,.sm-syn,.sm-gframe').forEach((el) =>
        ro.observe(el)
      );
    });

    let alive = true;
    const onFonts = () => {
      if (alive) measure();
    };
    if (document.fonts?.ready) document.fonts.ready.then(onFonts);
    document.fonts?.addEventListener('loadingdone', onFonts);

    const st = anim.current;
    return () => {
      alive = false;
      ro.disconnect();
      document.fonts?.removeEventListener('loadingdone', onFonts);
      mq.removeEventListener('change', onMq);
      if (st.raf) cancelAnimationFrame(st.raf);
      st.raf = 0;
    };
  }, [measure, open, title]);

  React.useEffect(() => {
    if (!tapped) return;
    const onDown = (e: PointerEvent) => {
      if (cardRef.current && !cardRef.current.contains(e.target as Node)) {
        setTapped(false);
      }
    };
    document.addEventListener('pointerdown', onDown);
    return () => document.removeEventListener('pointerdown', onDown);
  }, [tapped]);

  const go = (d: number) => setIndex((i) => i + d);
  const goTo = (j: number) =>
    setIndex((i) => {
      const cur = ((i % n) + n) % n;
      let d = j - cur;
      if (d > n / 2) d -= n;
      if (d < -n / 2) d += n;
      return i + d;
    });

  const current = ((index % n) + n) % n;
  const stop = (e: React.SyntheticEvent) => e.stopPropagation();

  const highlightBlock = (h: ServiceHighlight) => (
    <>
      <span className="sm-sv">{h.value}</span>
      <span className="sm-sl">{h.label}</span>
    </>
  );

  return (
    <div
      ref={cardRef}
      className={`sm-card ${className}`}
      style={{ width, height }}
      tabIndex={0}
      role="group"
      aria-roledescription="interactive service showcase"
      aria-label={`${title} — ${subtitle}`}
      data-open={isOpen ? 'true' : 'false'}
      onPointerEnter={(e) => {
        if (e.pointerType === 'mouse') setHovered(true);
      }}
      onPointerLeave={(e) => {
        if (e.pointerType === 'mouse') setHovered(false);
      }}
      onPointerUp={(e) => {
        if ((e.target as Element).closest('button')) return;
        setTapped((v) => !v);
      }}
      onFocus={(e) => {
        let visible = false;
        try {
          visible = (e.target as Element).matches(':focus-visible');
        } catch {
          visible = true;
        }
        if (visible) setFocusOpen(true);
      }}
      onBlur={(e) => {
        if (!cardRef.current?.contains(e.relatedTarget as Node)) {
          setFocusOpen(false);
        }
      }}
      onKeyDown={(e) => {
        if (e.key === 'Escape') {
          setFocusOpen(false);
          setTapped(false);
          return;
        }
        if (!isOpen) return;
        if (e.key === 'ArrowRight') {
          e.preventDefault();
          go(1);
        }
        if (e.key === 'ArrowLeft') {
          e.preventDefault();
          go(-1);
        }
      }}
    >
      {/* Hidden Ghost Face A (Dark cinematic full-bleed) */}
      <div ref={ghostA} className="sm-ghost sm-ghost-a" aria-hidden="true">
        <div className="sm-head">
          <div className="sm-headtxt">
            <span className="sm-t" style={{ fontSize: 22 }}>
              {title}
            </span>
            <span className="sm-a">{subtitle}</span>
          </div>
          <span className="sm-gbtn">
            {actionLabel} <ArrowRight className="ml-1.5 h-3.5 w-3.5" />
          </span>
        </div>
        <div className="sm-gstats">
          {highlights.map((h, i) => (
            <div key={h.label + i} style={{ position: 'relative' }}>
              {i > 0 ? (
                <span
                  className="sm-gdiv"
                  style={{ position: 'absolute', left: 0, top: 2, bottom: 2, width: 1 }}
                />
              ) : null}
              <div className="sm-gstat">
                <span className="sm-gs">{highlightBlock(h)}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Hidden Ghost Face B (Light framed studio inspection) */}
      <div ref={ghostB} className="sm-ghost sm-ghost-b" aria-hidden="true">
        <div className="sm-gframe" />
        <div className="sm-body">
          <span className="sm-t" style={{ fontSize: 26 }}>
            {title}
          </span>
          <span className="sm-a">{subtitle}</span>
          <p className="sm-syn">{description}</p>
          <div className="sm-foot">
            <div className="sm-gstats">
              {shownHighlights.map((h, i) => (
                <div key={h.label + i} className="sm-gstat">
                  <span className="sm-gs">{highlightBlock(h)}</span>
                </div>
              ))}
            </div>
            <span className="sm-gbtn">
              {actionLabel} <ArrowRight className="ml-1.5 h-3.5 w-3.5" />
            </span>
          </div>
        </div>
      </div>

      {/* Live Visual Frame */}
      <div className="sm-frame" ref={frameRef}>
        {scenes.map((sc, j) => (
          <img
            key={`${sc.webp}-${j}`}
            ref={(el) => {
              slidesRef.current[j] = el;
            }}
            className="sm-slide"
            src={sc.webp}
            alt={j === current ? sc.alt : ''}
            aria-hidden={j === current ? undefined : true}
            width={1400}
            height={1050}
            loading="eager"
            decoding="async"
            draggable={false}
          />
        ))}
        <div className="sm-scrim" ref={scrimRef} />

        {scenes.length > 1 && (
          <div className="sm-ctl" ref={ctlRef} style={{ opacity: 0 }}>
            <button
              type="button"
              className="sm-arrow"
              style={{ left: 12 }}
              aria-label="Previous visual scene"
              onClick={() => go(-1)}
              onPointerUp={stop}
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              className="sm-arrow"
              style={{ right: 12 }}
              aria-label="Next visual scene"
              onClick={() => go(1)}
              onPointerUp={stop}
            >
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
            <div className="sm-dots">
              {scenes.map((_, j) => (
                <button
                  key={j}
                  type="button"
                  className="sm-dot"
                  aria-label={`Show scene ${j + 1} of ${n}`}
                  aria-current={j === current ? 'true' : 'false'}
                  onClick={() => goTo(j)}
                  onPointerUp={stop}
                />
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Live Ink-Split Typography & Action */}
      <div className="sm-live sm-ink" ref={titleRef} style={{ zIndex: 2 }}>
        <span className="sm-inkl">
          <span className="sm-t" style={{ fontSize: 'inherit' }}>
            {title}
          </span>
        </span>
        <span className="sm-inkd" aria-hidden="true">
          <span className="sm-t" style={{ fontSize: 'inherit' }}>
            {title}
          </span>
        </span>
      </div>

      <div className="sm-live sm-ink" ref={subtitleRef} style={{ zIndex: 2 }}>
        <span className="sm-inkl">
          <span className="sm-a" style={{ marginTop: 0 }}>
            {subtitle}
          </span>
        </span>
        <span className="sm-inkd" aria-hidden="true">
          <span className="sm-a" style={{ marginTop: 0 }}>
            {subtitle}
          </span>
        </span>
      </div>

      <p
        className="sm-live sm-syn"
        ref={synRef}
        style={{ margin: 0, opacity: 0, zIndex: 1 }}
      >
        {description}
      </p>

      {highlights.map((h, i) => (
        <div
          key={h.label + i}
          className="sm-live sm-ink"
          ref={(el) => {
            statsRef.current[i] = el;
          }}
          style={{ zIndex: 2 }}
        >
          <span className="sm-inkl">{highlightBlock(h)}</span>
          <span className="sm-inkd" aria-hidden="true">
            {highlightBlock(h)}
          </span>
        </div>
      ))}

      {highlights.slice(1).map((_, i) => (
        <div
          key={i}
          className="sm-live sm-div"
          ref={(el) => {
            dividersRef.current[i] = el;
          }}
          style={{ width: 1, zIndex: 2 }}
          aria-hidden="true"
        />
      ))}

      <div className="sm-btnshadow" ref={btnShadowRef} aria-hidden="true" />
      <button
        type="button"
        className="sm-btn"
        ref={btnRef}
        onClick={() => onAction?.()}
        onPointerUp={stop}
      >
        <span className="sm-glass" ref={glassRef} />
        <span className="sm-solid" ref={solidRef} />
        <span className="sm-bl sm-bl-l" ref={labelLRef}>
          {actionLabel} <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </span>
        <span className="sm-bl sm-bl-d" ref={labelDRef} aria-hidden="true">
          {actionLabel} <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </span>
      </button>
    </div>
  );
}
