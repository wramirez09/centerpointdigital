// Illustrations beside each service headline, keyed by service slug.
// They are samples, not client work: "Northline" and "Your business" are made-up names.
import type { CSSProperties, ReactNode } from 'react';
import { Check } from '@/components/Icons/Icons';
import v from './visual.module.css';

const INK = '#141312';
const BODY = '#5A5750';
const MUTED = '#716E67';
const FAINT = '#B5B2AB';
const LINE = '#E2DFD8';

/* ── Web design & development: leads before and after launch ── */
function ConversionChart() {
  return (
    <figure className={`${v.panel} ${v.wide}`}>
      <div className={v.chartHead}>
        <p className="cp-eyebrow">Leads from your site</p>
        <div className={v.legend}>
          <span>
            <svg width="18" height="4" aria-hidden="true"><line x1="0" y1="2" x2="18" y2="2" stroke={FAINT} strokeWidth="2" strokeDasharray="4 3" /></svg>
            Template site
          </span>
          <span>
            <svg width="18" height="4" aria-hidden="true"><line x1="0" y1="2" x2="18" y2="2" stroke={INK} strokeWidth="3" /></svg>
            Built to convert
          </span>
        </div>
      </div>
      <svg viewBox="0 0 520 290" role="img" className={v.svg}
        aria-label="Illustrative chart: leads stay flat on a template site and climb steadily after a conversion-focused site launches">
        {[60, 120, 180].map((y) => <line key={y} x1="20" y1={y} x2="500" y2={y} stroke="#EDEBE6" />)}
        <line x1="20" y1="240" x2="500" y2="240" stroke={LINE} />
        <line x1="220" y1="34" x2="220" y2="240" stroke={FAINT} strokeDasharray="3 4" />
        <text x="228" y="44" fontSize="13" fontWeight="700" fill={BODY}>Launch</text>
        <path className={v.wArea} d="M220 228 C 300 200, 360 140, 500 62 L 500 240 L 220 240 Z" fill={INK} fillOpacity="0.06" />
        <path d="M20 230 C 80 224, 140 236, 220 228 C 300 232, 380 222, 500 226" fill="none" stroke={FAINT}
          strokeWidth="2.5" strokeDasharray="6 5" strokeLinecap="round" />
        <path className={v.wLine} pathLength={1} d="M20 230 C 80 224, 140 236, 220 228 C 300 200, 360 140, 500 62" fill="none" stroke={INK}
          strokeWidth="3.5" strokeLinecap="round" />
        <circle className={v.wDot} cx="500" cy="62" r="6" fill={INK} />
        <circle className={v.wHalo} cx="500" cy="62" r="12" fill={INK} fillOpacity="0.12" />
        <text x="20" y="270" fontSize="13" fill={MUTED}>Before</text>
        <text x="500" y="270" fontSize="13" fill={MUTED} textAnchor="end">After launch</text>
      </svg>
      <figcaption className={v.caption}>Illustrative. We measure every launch against your own analytics.</figcaption>
    </figure>
  );
}

/* ── Mobile apps: a sample Android screen in Java ── */
function Kw({ children }: { children: ReactNode }) {
  return <span className={v.kw}>{children}</span>;
}

function CodeCard() {
  return (
    <figure aria-label="Sample Android code in Java" className={`${v.panel} ${v.code}`}>
      <div className={v.codeBar}>
        <span className={v.dots} aria-hidden="true"><i /><i /><i /></span>
        <span className={`${v.mono} ${v.fileName}`}>SignInActivity.java</span>
      </div>
      {/* Focusable so the code can be scrolled sideways from the keyboard on narrow screens. */}
      <pre className={`${v.mono} ${v.pre}`} tabIndex={0}>
        <code>
          <Kw>public class</Kw>{' SignInActivity\n    '}<Kw>extends</Kw>{' AppCompatActivity {\n\n  '}
          <span className={v.ann}>@Override</span>{'\n  '}
          <Kw>protected void</Kw>{' onCreate(Bundle state) {\n    '}
          <Kw>super</Kw>{'.onCreate(state);\n    setContentView(R.layout.sign_in);\n\n'}
          {'    findViewById(R.id.sign_in)\n      .setOnClickListener(v ->\n        auth.signIn(email(), password())\n'}
          {'          .addOnSuccessListener(user ->\n            openHome(user)));\n  }\n}'}
          <span className={v.caret} aria-hidden="true" />
        </code>
      </pre>
    </figure>
  );
}

/* ── AI & RAG applications: a small neural network ── */
const NN_X = [40, 147, 253, 360];
const NN_LAYERS = [[60, 113, 167, 220], [40, 90, 140, 190, 240], [40, 90, 140, 190, 240], [90, 140, 190]];
const NN_PATH = [113, 90, 140, 140]; // the highlighted node in each layer
const NN_D = NN_PATH.map((y, i) => `${i ? 'L' : 'M'}${NN_X[i]} ${y}`).join('');

// Every node in layer i joined to every node in layer i + 1.
const edges = (i: number) =>
  NN_LAYERS[i].flatMap((a) => NN_LAYERS[i + 1].map((b) => `M${NN_X[i]} ${a}L${NN_X[i + 1]} ${b}`)).join('');

function NeuralNet() {
  return (
    <figure className={`${v.panel} ${v.narrow}`}>
      <p className="cp-eyebrow">Inside a language model</p>
      <svg viewBox="0 0 400 284" role="img" className={v.svg}
        aria-label="Illustrative neural network: input tokens pass through two hidden layers to an output, with one highlighted path through the network">
        {[0, 1, 2].map((i) => <path key={i} d={edges(i)} fill="none" stroke={LINE} strokeWidth="1" />)}
        <path className={v.aiPath} pathLength={1} d={NN_D} fill="none" stroke={INK}
          strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        <path className={v.aiPulse} pathLength={1} d={NN_D} fill="none" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        <g fill="#FFFFFF" stroke={FAINT} strokeWidth="1.5">
          {NN_LAYERS.flatMap((ys, i) => ys.filter((y) => y !== NN_PATH[i])
            .map((y) => <circle key={`${i}-${y}`} cx={NN_X[i]} cy={y} r="9" />))}
        </g>
        <g className={v.aiOn} fill={INK}>
          {NN_PATH.map((y, i) => <circle key={i} cx={NN_X[i]} cy={y} r="9" />)}
        </g>
        <circle className={v.halo} cx="360" cy="140" r="16" fill={INK} fillOpacity="0.12" />
        <text x="40" y="276" fontSize="13" fill={MUTED} textAnchor="middle">Input</text>
        <text x="200" y="276" fontSize="13" fill={MUTED} textAnchor="middle">Hidden layers</text>
        <text x="360" y="276" fontSize="13" fill={MUTED} textAnchor="middle">Output</text>
      </svg>
      <figcaption className={v.caption}>Illustrative. Your documents ground every answer the model gives.</figcaption>
    </figure>
  );
}

/* ── Branding & identity: a sample brand board ── */
function LogoMark({ size, fill, className }: { size: number; fill: string; className?: string }) {
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 56 56">
      <path d="M28 4a24 24 0 1 0 24 24H28z" fill={fill} />
      <rect x="32" y="4" width="20" height="20" rx="4" fill="#8C8981" />
    </svg>
  );
}

const SWATCHES = [
  { name: 'Ink', color: INK },
  { name: 'Stone', color: BODY },
  { name: 'Ash', color: FAINT },
  { name: 'Paper', color: '#F7F6F3' },
];

function BrandBoard() {
  return (
    <aside aria-label="Brand identity system" className={`${v.panel} ${v.board}`}>
      <figure role="img" aria-label="A brand board: logo mark, color palette, typeface and business card" className={v.stack}>
        <div aria-hidden="true" className={v.logoPanel}>
          <LogoMark size={56} fill="#F7F6F3" className={v.logoIn} />
          <span className={v.wordmark}>Northline</span>
          <span className={v.logoLabel}>Primary logo</span>
        </div>
        <div aria-hidden="true" className={v.swatches}>
          {SWATCHES.map((sw) => (
            <div key={sw.name}>
              <div className={v.swatch}
                style={{ background: sw.color, border: sw.name === 'Paper' ? `1px solid ${LINE}` : undefined }} />
              <span className={v.tiny}>{sw.name}</span>
            </div>
          ))}
        </div>
        <div aria-hidden="true" className={v.boardRow}>
          <div className={`${v.tile} ${v.typeTile}`}>
            <span className={v.aa}>Aa</span>
            <span className={v.tiny} style={{ marginTop: 10 }}>DM Sans · 400–800</span>
          </div>
          <div className={`${v.tile} ${v.cardTile}`}>
            <div className={v.bizCard}>
              <LogoMark size={18} fill={INK} />
              <div>
                <div style={{ width: 56, height: 5, borderRadius: 3, background: INK }} />
                <div style={{ marginTop: 4, width: 80, height: 4, borderRadius: 2, background: FAINT }} />
              </div>
            </div>
          </div>
        </div>
      </figure>
    </aside>
  );
}

/* ── SEO & digital marketing: a local search with your business first ── */
const PIN = 'M14 35s12-12.5 12-21A12 12 0 0 0 2 14c0 8.5 12 21 12 21z';
const STARS = [6, 19, 32, 45, 58].map((x) => `M${x} .5l1.6 3.7 4 .3-3 2.6.9 3.9L${x} 9l-3.5 2 .9-3.9-3-2.6 4-.3z`);

function SearchResult() {
  return (
    <aside aria-label="Search results" className={`${v.panel} ${v.board}`}>
      <figure role="img" className={v.stack}
        aria-label="A local search for plumber near me, with your business first in the map listings and the search results">
        <div aria-hidden="true" className={v.search}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={BODY} strokeWidth="2" strokeLinecap="round">
            <circle cx="11" cy="11" r="7" />
            <path d="M20 20l-4-4" />
          </svg>
          <span className={v.query}>plumber near me</span>
        </div>
        <div aria-hidden="true" className={v.mapCard}>
          <div className={v.map}>
            <svg width="100%" height="112" viewBox="0 0 352 112" preserveAspectRatio="none" style={{ inset: 0 }}>
              <path d="M0 70 L352 40 M120 0 L150 112 M250 0 L230 112 M0 20 L352 100" stroke="#FFFFFF" strokeWidth="7" fill="none" />
              <path d="M0 92 L352 70" stroke="#FFFFFF" strokeWidth="3" fill="none" />
            </svg>
            <svg className={v.pinDrop} width="28" height="36" viewBox="0 0 28 36" style={{ left: 'calc(50% - 14px)', top: 26 }}>
              <path d={PIN} fill={INK} />
              <circle cx="14" cy="14" r="4.5" fill="#F7F6F3" />
            </svg>
            <svg width="16" height="20" viewBox="0 0 28 36" style={{ left: '22%', top: 60 }}><path d={PIN} fill={FAINT} /></svg>
            <svg width="16" height="20" viewBox="0 0 28 36" style={{ left: '74%', top: 18 }}><path d={PIN} fill={FAINT} /></svg>
          </div>
          <div className={v.listing}>
            <span className={v.rank}>1</span>
            <div style={{ flex: '1 1 auto' }}>
              <span className={v.bizName}>Your business</span>
              <span className={v.bizMeta}>
                <svg className={v.stars} width="64" height="12" viewBox="0 0 64 12" fill={INK}>{STARS.map((d) => <path key={d} d={d} />)}</svg>
                Open now · Call · Directions
              </span>
            </div>
          </div>
        </div>
        <div aria-hidden="true" className={v.organic}>
          <div>
            <span className={v.url}>yourbusiness.com › services</span>
            <span className={v.resultTitle}>Licensed Plumber Near You · Same-Day Service</span>
            <div className={v.line} style={{ marginTop: 6, width: '92%' }} />
            <div className={v.line} style={{ marginTop: 5, width: '70%' }} />
          </div>
          <div className={v.nextResult}>
            <div className={v.line} style={{ width: '40%' }} />
            <div style={{ marginTop: 7, width: '78%', height: 9, borderRadius: 4, background: FAINT }} />
            <div className={v.line} style={{ marginTop: 7, width: '86%' }} />
          </div>
        </div>
      </figure>
    </aside>
  );
}

/* ── UI/UX design: a checkout wireframe becoming a prototype ── */
function WindowBar({ title }: { title: string }) {
  return (
    <div className={v.winBar}>
      <i /><i /><i />
      <span className={v.winTitle}>{title}</span>
    </div>
  );
}

function WireframeToPrototype() {
  const bar = (height: number, style: CSSProperties = {}) =>
    <div style={{ height, borderRadius: height > 20 ? 6 : 3, background: LINE, ...style }} />;
  return (
    <aside aria-label="From wireframe to prototype" className={`${v.panel} ${v.board}`}>
      <figure style={{ margin: 0 }}>
        <div role="img" className={v.window}
          aria-label="A grey wireframe of a checkout screen turning into a finished, clickable prototype">
          <WindowBar title="Checkout flow" />
          <div className={v.flow}>
            <div className={`${v.screen} ${v.wire}`}>
              {bar(10, { width: '60%' })}
              {bar(60, { background: '#EEECE7' })}
              {bar(8)}
              {bar(8, { width: '70%' })}
              <div style={{ height: 26, borderRadius: 6, border: `1px dashed ${FAINT}` }} />
              {bar(28, { marginTop: 'auto' })}
            </div>
            <svg width="18" height="18" viewBox="0 0 14 14" fill="none" stroke={MUTED} strokeWidth="1.8" strokeLinecap="round"
              strokeLinejoin="round" aria-hidden="true" className={v.nudge} style={{ flexShrink: 0 }}>
              <path d="M2 7h10M8 3l4 4-4 4" />
            </svg>
            <div className={`${v.screen} ${v.proto}`}>
              <div className={v.protoTitle}>Checkout</div>
              <div className={v.summary}>Order summary</div>
              <div className={v.field}>Email</div>
              <div className={v.field}>Card number</div>
              <div className={v.pay}>
                Pay now
                <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
                  <path d="M3 2l9 5-4 1-1 4z" fill="#FFFFFF" stroke={INK} strokeWidth="1.2" strokeLinejoin="round" />
                </svg>
              </div>
            </div>
          </div>
          <div className={v.flowLabels}>
            <span>Wireframe</span>
            <span>Prototype</span>
          </div>
        </div>
        <figcaption className={v.note}>From rough wireframe to a clickable prototype, tested before it’s built.</figcaption>
      </figure>
    </aside>
  );
}

/* ── Social media management: a week of scheduled posts ── */
const WEEK = [
  { d: 'M', n: 14, post: true },
  { d: 'T', n: 15 },
  { d: 'W', n: 16, post: true },
  { d: 'T', n: 17 },
  { d: 'F', n: 18, post: true, selected: true },
  { d: 'S', n: 19 },
  { d: 'S', n: 20 },
];

function ContentCalendar() {
  return (
    <aside aria-label="A week of scheduled posts" className={`${v.panel} ${v.board}`}>
      <figure style={{ margin: 0 }}>
        <div role="img" className={v.window}
          aria-label="A weekly content calendar with posts scheduled on Monday, Wednesday and Friday, and a preview of Friday's post">
          <WindowBar title="Content calendar · This week" />
          <div className={v.week}>
            {WEEK.map((day) => (
              <div key={day.n} className={`${v.day} ${day.selected ? v.selected : ''}`}>
                <span className={v.dayLetter}>{day.d}</span>
                <span className={v.dayNum}>{day.n}</span>
                <span className={`${v.mark} ${day.post ? v.marked : ''}`} />
              </div>
            ))}
          </div>
          <div className={v.post}>
            <div className={v.postHead}>
              <span className={v.avatar} />
              <span className={v.postName}>Your business</span>
              <span className={v.network}>Instagram</span>
            </div>
            <div className={v.postImage}>Weekend special</div>
            <div className={v.postLines}>
              <div />
              <div style={{ width: '65%' }} />
            </div>
            <div className={v.status}><Check className={`cp-check ${v.tick}`} size={14} />Approved · Scheduled Fri 9:00 AM</div>
          </div>
        </div>
        <figcaption className={v.note}>A month of on-brand posts, approved by you and scheduled ahead.</figcaption>
      </figure>
    </aside>
  );
}

// wide: the visual grows with the headline column, which then starts narrower.
export const HERO_VISUALS: Record<string, { Visual: () => ReactNode; wide?: boolean }> = {
  'web-design-development':  { Visual: ConversionChart, wide: true },
  'mobile-apps':             { Visual: CodeCard },
  'ai-rag-applications':     { Visual: NeuralNet },
  'branding-identity':       { Visual: BrandBoard },
  'seo-digital-marketing':   { Visual: SearchResult },
  'ui-ux-design':            { Visual: WireframeToPrototype },
  'social-media-management': { Visual: ContentCalendar },
};
