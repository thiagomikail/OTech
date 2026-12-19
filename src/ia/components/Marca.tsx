import { useCallback, useEffect, useRef } from 'react';

/*
 * The Unifei mark (gear, navy disc, E, lightning bolt), redrawn as SVG from the
 * official raster so each part can move on its own. Geometry is centered on the
 * gear axis (0,0); measurements come from the 500px official PNG.
 *
 * Motion (see DESIGN.md, "The Unifei mark"):
 * - entrance, once: the gear spins up and settles, then the bolt falls along its
 *   own axis and strikes; on impact the disc flashes, sparks fly from the tip and
 *   the gear jolts.
 * - golpe: every time a case is pinned, the gear indexes one tooth (45°) and the
 *   bolt strikes again. Tapping the mark does the same.
 * - idle: the gear turns slowly while the mark is on screen.
 * Reduced motion: static mark, no loop, no strike.
 */

const CINZA = '#a2aaad';
const AZUL = '#013a70';
const VERMELHO = '#d92a1d';
const BRANCO = '#ffffff';

/** 8 trapezoidal teeth centered at 22.5° + 45°k; root r=99, tip r=120, bore r=80. */
function caminhoEngrenagem() {
  const p = (r: number, graus: number) => {
    const a = ((graus - 90) * Math.PI) / 180;
    return `${(r * Math.cos(a)).toFixed(2)} ${(r * Math.sin(a)).toFixed(2)}`;
  };
  let d = '';
  for (let k = 0; k < 8; k++) {
    const c = 22.5 + 45 * k;
    d += `${k === 0 ? 'M' : 'L'}${p(99, c - 12.5)} L${p(120, c - 9.5)} L${p(120, c + 9.5)} L${p(99, c + 12.5)} `;
    d += `A99 99 0 0 1 ${p(99, c + 45 - 12.5)} `;
  }
  d += 'Z M80 0 A80 80 0 1 0 -80 0 A80 80 0 1 0 80 0 Z';
  return d;
}
const ENGRENAGEM = caminhoEngrenagem();

const E = 'M-45.5 -46 H45.5 V-35 H-24.5 V-6 H27.5 V6 H-24.5 V36 H45.5 V47 H-45.5 Z';
/** Two blades, as in the official mark: a capped upper blade and a pointed lower one that does not touch it. */
const RAIO = 'M29.5 -95 L46.5 -86 L-4.5 -6 L-40.5 41 Z M41.5 -42 L21.5 -6 L-2.5 36 L-21.5 66 L-35.5 90 L-37.5 94 L-38.5 90 L-26.5 66 L-12.5 36 L8.5 -6 L33.5 -36 Z';
/** Bolt axis, top to bottom tip, normalized: the bolt falls along it. */
const EIXO = { x: -0.333, y: 0.943 };
const PONTA = { x: -37.5, y: 94 };
const FAISCAS = [-150, -115, -80, -40, -5, 30];

type Props = {
  /** Increments each time a case is pinned: the gear indexes one tooth and the bolt strikes. */
  golpes?: number;
  /** Play the entrance (spin-up and strike) on mount. */
  entrada?: boolean;
  /** Draw the drafting centerlines through the gear axis. */
  linhas?: boolean;
  /** No motion at all (title block, print, slides). */
  estatica?: boolean;
  className?: string;
};

export default function Marca({ golpes = 0, entrada = false, linhas = false, estatica = false, className }: Props) {
  const raiz = useRef<SVGSVGElement>(null);
  const indexador = useRef<SVGGElement>(null);
  const raio = useRef<SVGGElement>(null);
  const clarao = useRef<SVGCircleElement>(null);
  const faiscas = useRef<SVGGElement>(null);
  const angulo = useRef(0);
  const primeiro = useRef(true);

  const calmo = () => estatica || window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const golpear = useCallback((queda: number, atraso: number, giro: { de: number; para: number; dur: number } | null) => {
    const g = indexador.current;
    const r = raio.current;
    const cl = clarao.current;
    const fs = faiscas.current;
    if (!g || !r || !cl || !fs || typeof g.animate !== 'function') return;
    const ease = 'cubic-bezier(0.16, 1, 0.3, 1)';
    if (giro) {
      g.animate(
        [
          { transform: `rotate(${giro.de}deg)` },
          { transform: `rotate(${giro.para + 4}deg)`, offset: 0.82 },
          { transform: `rotate(${giro.para}deg)` },
        ],
        { duration: giro.dur, easing: ease, fill: 'forwards' },
      );
    }
    const impacto = atraso + 300;
    const dx = -EIXO.x * queda;
    const dy = -EIXO.y * queda;
    // fall along the bolt's own axis (gravity: ease-in), land, a 3px rebound, rest
    r.animate(
      [
        { transform: `translate(${dx}px, ${dy}px)`, easing: 'cubic-bezier(0.55, 0, 1, 0.45)' },
        { transform: 'translate(0px, 0px)', offset: 0.77, easing: 'ease-out' },
        { transform: `translate(${EIXO.x * 3}px, ${EIXO.y * 3}px)`, offset: 0.88, easing: 'ease-in-out' },
        { transform: 'translate(0px, 0px)' },
      ],
      { duration: 390, delay: atraso, fill: 'backwards' },
    );
    r.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 90, delay: atraso, fill: 'backwards' });
    cl.animate([{ opacity: 0 }, { opacity: 0.32, offset: 0.12 }, { opacity: 0 }], {
      duration: 300,
      delay: impacto,
      easing: 'ease-out',
    });
    Array.from(fs.children).forEach((f, k) => {
      f.animate(
        [
          { strokeDashoffset: 1, opacity: 1 },
          { strokeDashoffset: -0.2, opacity: 1, offset: 0.55 },
          { strokeDashoffset: -1, opacity: 0 },
        ],
        { duration: 420, delay: impacto + k * 12, easing: 'cubic-bezier(0.2, 0.7, 0.3, 1)' },
      );
    });
    // the gear takes the hit: a small damped jolt on top of where it stands
    const a = giro ? giro.para : angulo.current;
    g.animate(
      [
        { transform: `rotate(${a}deg)` },
        { transform: `rotate(${a + 5}deg)`, offset: 0.2 },
        { transform: `rotate(${a - 2}deg)`, offset: 0.5 },
        { transform: `rotate(${a + 0.8}deg)`, offset: 0.75 },
        { transform: `rotate(${a}deg)` },
      ],
      { duration: 560, delay: impacto, easing: 'ease-out', fill: 'forwards', composite: 'replace' },
    );
  }, []);

  const indexar = useCallback(() => {
    if (calmo()) return;
    const de = angulo.current;
    angulo.current = de + 45;
    golpear(150, 320, { de, para: angulo.current, dur: 560 });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [golpear]);

  // entrance
  useEffect(() => {
    if (!entrada || calmo()) return;
    golpear(260, 760, { de: -225, para: 0, dur: 1100 });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [entrada, golpear]);

  // a case was pinned
  useEffect(() => {
    if (primeiro.current) {
      primeiro.current = false;
      return;
    }
    if (golpes > 0) indexar();
  }, [golpes, indexar]);

  // idle turn only while on screen
  useEffect(() => {
    const el = raiz.current;
    if (!el || estatica || typeof IntersectionObserver === 'undefined') return;
    const io = new IntersectionObserver(([e]) => el.classList.toggle('marca-visivel', e.isIntersecting));
    io.observe(el);
    return () => io.disconnect();
  }, [estatica]);

  const desenho = (
    <svg
      ref={raiz}
      className={`marca${estatica ? ' marca-estatica' : ''}${className ? ` ${className}` : ''}`}
      viewBox={linhas ? '-140 -140 280 280' : '-122 -122 244 244'}
      role="img"
      aria-label="Símbolo da Unifei: engrenagem, letra E e raio"
    >
      {linhas && (
        <g className="marca-linhas" aria-hidden="true">
          <line x1="-138" y1="0" x2="138" y2="0" pathLength={1} />
          <line x1="0" y1="-138" x2="0" y2="138" pathLength={1} />
        </g>
      )}
      <g className="marca-lento">
        <g ref={indexador} className="marca-giro">
          <path d={ENGRENAGEM} fill={CINZA} fillRule="evenodd" />
        </g>
      </g>
      <circle r="80" fill={BRANCO} />
      <circle r="74" fill={AZUL} />
      <circle ref={clarao} r="74" fill={BRANCO} opacity="0" />
      <path d={E} fill={BRANCO} />
      <g ref={raio} className="marca-raio">
        <path d={RAIO} fill={VERMELHO} />
      </g>
      <g ref={faiscas} className="marca-faiscas" aria-hidden="true">
        {FAISCAS.map((graus) => {
          const a = (graus * Math.PI) / 180;
          const x1 = PONTA.x + Math.cos(a) * 8;
          const y1 = PONTA.y - Math.sin(a) * 8;
          const x2 = PONTA.x + Math.cos(a) * 30;
          const y2 = PONTA.y - Math.sin(a) * 30;
          return <line key={graus} x1={x1} y1={y1} x2={x2} y2={y2} pathLength={1} />;
        })}
      </g>
    </svg>
  );

  if (estatica) return desenho;
  return (
    <button type="button" className="marca-botao" onClick={indexar} aria-label="Girar a engrenagem da Unifei">
      {desenho}
    </button>
  );
}
