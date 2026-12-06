import * as React from 'react';

/**
 * 1.5px architectural protection schematic showing mains distribution,
 * earth leakage protection (RCD), surge arrestor path, and earth electrode.
 * Draws smoothly on scroll via IntersectionObserver; static under reduced motion.
 */
export function ComplianceSchematic() {
  const ref = React.useRef<SVGSVGElement>(null);
  const [visible, setVisible] = React.useState(false);

  React.useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setVisible(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <figure className="relative rounded-[2rem] border border-white/15 bg-[#07121E]/85 p-6 sm:p-8">
      <svg
        ref={ref}
        viewBox="0 0 560 300"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-auto"
        role="img"
        aria-label="Technical schematic illustrating distribution board, residual-current protection, surge arrestor path, and earthing electrode"
      >
        {/* Subtle structural grid */}
        <g stroke="rgba(246,245,241,0.06)" strokeWidth="1">
          <line x1="0" y1="75" x2="560" y2="75" />
          <line x1="0" y1="150" x2="560" y2="150" />
          <line x1="0" y1="225" x2="560" y2="225" />
          <line x1="140" y1="0" x2="140" y2="300" />
          <line x1="280" y1="0" x2="280" y2="300" />
          <line x1="420" y1="0" x2="420" y2="300" />
        </g>

        {/* Main supply bus */}
        <path
          d="M 48 80 H 150 V 140 H 240"
          stroke="#93C5FD"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="schematic-draw"
          data-animate="true"
          data-visible={visible ? 'true' : 'false'}
        />

        {/* Mains Isolator Block */}
        <rect x="150" y="54" width="88" height="52" rx="10" stroke="#F6F5F1" strokeWidth="1.5" fill="rgba(11,27,43,0.9)" />
        <text x="194" y="84" textAnchor="middle" fill="#F6F5F1" fontSize="11" fontFamily="JetBrains Mono, monospace">
          ISOLATOR
        </text>

        {/* RCD / Earth Leakage Block */}
        <rect x="240" y="114" width="112" height="54" rx="10" stroke="#F27830" strokeWidth="1.5" fill="rgba(242,120,48,0.12)" />
        <text x="296" y="139" textAnchor="middle" fill="#F6F5F1" fontSize="11" fontFamily="JetBrains Mono, monospace">
          RCD TEST
        </text>
        <text x="296" y="155" textAnchor="middle" fill="rgba(246,245,241,0.72)" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
          TRIP / CONTINUITY
        </text>

        {/* Load Circuit Branches */}
        <path
          d="M 352 140 H 460 M 410 140 V 80 H 495 M 410 140 V 200 H 495"
          stroke="#F6F5F1"
          strokeOpacity="0.82"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="schematic-draw"
          data-animate="true"
          data-visible={visible ? 'true' : 'false'}
        />

        {/* Surge Protection Device -> Earth Electrode */}
        <rect x="150" y="176" width="88" height="46" rx="10" stroke="#F6F5F1" strokeOpacity="0.7" strokeWidth="1.5" />
        <text x="194" y="203" textAnchor="middle" fill="#F6F5F1" fontSize="10.5" fontFamily="JetBrains Mono, monospace">
          SURGE / SPD
        </text>

        <path
          d="M 194 106 V 176 M 194 222 V 256"
          stroke="#93C5FD"
          strokeWidth="1.75"
          strokeLinecap="round"
          className="schematic-draw"
          data-animate="true"
          data-visible={visible ? 'true' : 'false'}
        />

        {/* IEC Earth Symbol */}
        <g stroke="#93C5FD" strokeWidth="1.75" strokeLinecap="round">
          <line x1="168" y1="256" x2="220" y2="256" />
          <line x1="177" y1="266" x2="211" y2="266" />
          <line x1="186" y1="276" x2="202" y2="276" />
        </g>

        {/* Labels */}
        <text x="48" y="66" fill="rgba(246,245,241,0.68)" fontSize="10" fontFamily="JetBrains Mono, monospace">
          SUPPLY IN
        </text>
        <text x="502" y="84" fill="rgba(246,245,241,0.78)" fontSize="10" fontFamily="JetBrains Mono, monospace">
          CIRCUITS
        </text>
        <text x="502" y="204" fill="rgba(246,245,241,0.78)" fontSize="10" fontFamily="JetBrains Mono, monospace">
          PROTECTED
        </text>
        <text x="234" y="270" fill="#93C5FD" fontSize="10" fontFamily="JetBrains Mono, monospace">
          EARTHING PATH
        </text>
      </svg>
      <figcaption className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-3 text-xs text-limestone/65">
        <span>Illustrative protection architecture: isolation, residual-current tripping, surge diversion, and earthing continuity.</span>
      </figcaption>
    </figure>
  );
}
