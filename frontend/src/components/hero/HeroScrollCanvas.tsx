import React, { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useMotionTemplate, useMotionValue, useSpring, useTransform, type MotionValue } from 'framer-motion';
import {
  Bot,
  CheckCircle2,
  Code2,
  Cpu,
  Globe2,
  Search,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  Workflow,
} from 'lucide-react';
import { QEVNARO_CHEVRON_PATH, QEVNARO_NAVY_PATH, QevnaroLogoMark } from '../common/QevnaroLogo';

interface Props {
  progress: MotionValue<number>;
  reduce?: boolean;
}

const BUILD_PRODUCTS = {
  pulsencare: {
    name: 'Pulse n Care',
    host: 'pulsencare.com · shipped production build',
    desktop: '/assets/work/pulsencare-desktop.webp',
    mobile: '/assets/work/pulsencare-mobile.webp',
    stack: ['React + TypeScript', 'WebRTC Consults', 'Leaflet Dispatch', 'ABDM Records'],
  },
  menusqr: {
    name: 'MenusQR',
    host: 'menusqr.in · instant QR dining PWA',
    desktop: '/assets/work/menusqr-desktop.webp',
    mobile: '/assets/work/menusqr-mobile.webp',
    stack: ['Progressive Web App', 'WebSockets Sync', 'UPI Checkout', 'Gemini OCR'],
  },
} as const;

const GROW_MILESTONES = [
  { n: '01', title: 'Core & Speed', sub: 'Semantic HTML & Core Web Vitals', icon: Code2 },
  { n: '02', title: 'Technical SEO', sub: 'Intent pages & structured schema', icon: Search },
  { n: '03', title: 'GEO & AI Answers', sub: 'Cited via llms.txt & entity proof', icon: Sparkles, badge: 'AI Cited' },
  { n: '04', title: 'Paid Media', sub: 'Google, Meta & CRM tracking', icon: TrendingUp },
];

const BUS_PATHS = [
  'M 320 190 L 236 190 Q 220 190 220 174 L 220 96 Q 220 80 204 80 L 145 80',
  'M 320 190 L 404 190 Q 420 190 420 174 L 420 96 Q 420 80 436 80 L 495 80',
  'M 320 190 L 236 190 Q 220 190 220 206 L 220 284 Q 220 300 204 300 L 145 300',
  'M 320 190 L 404 190 Q 420 190 420 206 L 420 284 Q 420 300 436 300 L 495 300',
];

const AUTO_NODES = [
  {
    n: '01',
    title: 'Inbound Intake',
    sub: 'Forms, WhatsApp & email queued',
    pos: 'left-4 top-4 sm:left-6 sm:top-5',
    icon: Globe2,
    dark: false,
  },
  {
    n: '02',
    title: 'Document RAG',
    sub: 'Grounded in verified docs',
    pos: 'right-4 top-4 sm:right-6 sm:top-5',
    icon: Bot,
    dark: false,
  },
  {
    n: '03',
    title: 'CRM & Calendar',
    sub: 'Auto-sync & draft replies',
    pos: 'bottom-4 left-4 sm:bottom-5 sm:left-6',
    icon: Workflow,
    dark: false,
  },
  {
    n: '04',
    title: 'Human Review Gate',
    sub: 'Person approves before send',
    pos: 'bottom-4 right-4 sm:bottom-5 sm:right-6',
    icon: ShieldCheck,
    dark: true,
  },
];

/**
 * Pure 2D GPU-composited scroll stage for the Hero.
 * Animates only transform, opacity, clip-path wipes, pointer sheen, and SVG pathLength.
 */
export const HeroScrollCanvas: React.FC<Props> = ({ progress, reduce = false }) => {
  const stageRef = useRef<HTMLDivElement>(null);
  const [productKey, setProductKey] = useState<'pulsencare' | 'menusqr'>('pulsencare');
  const product = BUILD_PRODUCTS[productKey];

  // Pointer parallax + specular sheen coordinates (pure MotionValues, zero React re-renders)
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sxRaw = useMotionValue(360);
  const syRaw = useMotionValue(240);
  const px = useSpring(mx, { stiffness: 140, damping: 24, mass: 0.4 });
  const py = useSpring(my, { stiffness: 140, damping: 24, mass: 0.4 });
  const sx = useSpring(sxRaw, { stiffness: 180, damping: 28, mass: 0.35 });
  const sy = useSpring(syRaw, { stiffness: 180, damping: 28, mass: 0.35 });
  const pxInverse = useTransform(px, (v) => -v * 0.7);
  const sheenBg = useMotionTemplate`radial-gradient(360px circle at ${sx}px ${sy}px, rgba(49,117,254,0.085), transparent 72%)`;

  const onPointerMove = (e: React.PointerEvent) => {
    if (reduce) return;
    const rect = stageRef.current?.getBoundingClientRect();
    if (!rect || !rect.width || !rect.height) return;
    const relX = e.clientX - rect.left;
    const relY = e.clientY - rect.top;
    sxRaw.set(relX);
    syRaw.set(relY);
    mx.set((relX / rect.width - 0.5) * 16);
    my.set((relY / rect.height - 0.5) * 12);
  };
  const onPointerLeave = () => {
    mx.set(0);
    my.set(0);
  };

  /* ── Act 0 (0.00 -> 0.22): Hex Brand Aperture & Interactive Product Peeks ── */
  const act0Opacity = useTransform(progress, [0, 0.16, 0.25], [1, 1, 0]);
  const act0Scale = useTransform(progress, [0.12, 0.25], [1, 1.38]);
  const act0Pe = useTransform(progress, (v) => (v < 0.22 ? 'auto' : 'none'));
  const chevronDrop = useTransform(progress, [0.12, 0.25], [0, 32]);
  const peekTopY = useTransform(progress, [0, 0.22], [0, -28]);
  const peekBotY = useTransform(progress, [0, 0.22], [0, 28]);

  /* ── Act 1 (0.21 -> 0.49): 01 Build — Wireframe Wipe into Live Products ── */
  const act1Opacity = useTransform(progress, [0.19, 0.25, 0.45, 0.51], [0, 1, 1, 0]);
  const act1Y = useTransform(progress, [0.19, 0.26, 0.45, 0.51], [36, 0, 0, -28]);
  const act1Scale = useTransform(progress, [0.19, 0.26], [0.96, 1]);
  const act1Pe = useTransform(progress, (v) => (v >= 0.2 && v <= 0.49 ? 'auto' : 'none'));
  const wireDraw = useTransform(progress, [0.21, 0.3], [0, 1]);
  const scanClip = useTransform(progress, [0.26, 0.38], ['inset(0% 0% 100% 0%)', 'inset(0% 0% 0% 0%)']);
  const scanBeamY = useTransform(progress, [0.26, 0.38], ['0%', '100%']);
  const scanBeamOpacity = useTransform(progress, [0.25, 0.27, 0.37, 0.39], [0, 1, 1, 0]);
  const phoneEnterY = useTransform(progress, [0.25, 0.35], [40, 0]);
  const phoneScrollY = useTransform(progress, [0.33, 0.48], ['0%', '-36%']);
  const stackY = useTransform(progress, [0.31, 0.39], [16, 0]);
  const stackOpacity = useTransform(progress, [0.31, 0.39], [0, 1]);

  /* ── Act 2 (0.47 -> 0.75): 02 Grow — Gradient Area Curves & AI Citation ── */
  const act2Opacity = useTransform(progress, [0.47, 0.53, 0.71, 0.77], [0, 1, 1, 0]);
  const act2Y = useTransform(progress, [0.47, 0.54, 0.71, 0.77], [36, 0, 0, -28]);
  const curveBlue = useTransform(progress, [0.49, 0.66], [0, 1]);
  const curveNavy = useTransform(progress, [0.51, 0.67], [0, 1]);
  const areaClip = useTransform(progress, [0.49, 0.66], ['inset(0% 100% 0% 0%)', 'inset(0% 0% 0% 0%)']);
  const tipOpacity = useTransform(progress, [0.63, 0.68], [0, 1]);
  const m0Opacity = useTransform(progress, [0.5, 0.55], [0.25, 1]);
  const m1Opacity = useTransform(progress, [0.54, 0.59], [0.25, 1]);
  const m2Opacity = useTransform(progress, [0.58, 0.63], [0.25, 1]);
  const m3Opacity = useTransform(progress, [0.62, 0.67], [0.25, 1]);
  const milestoneOpacities = [m0Opacity, m1Opacity, m2Opacity, m3Opacity];

  /* ── Act 3 (0.73 -> 1.00): 03 Automate — 90-Deg Bus Circuit & Packets ── */
  const act3Opacity = useTransform(progress, [0.73, 0.79, 1], [0, 1, 1]);
  const act3Y = useTransform(progress, [0.73, 0.8], [36, 0]);
  const circuitDraw = useTransform(progress, [0.75, 0.88], [0, 1]);
  const coreScale = useTransform(progress, [0.74, 0.83], [0.84, 1]);
  const packetOpacity = useTransform(progress, [0.83, 0.88], [0, 1]);
  const gatePendingOpacity = useTransform(progress, [0.76, 0.85, 0.86], [1, 1, 0]);
  const gateApprovedOpacity = useTransform(progress, [0.86, 0.88, 1], [0, 1, 1]);
  const n0Scale = useTransform(progress, [0.77, 0.84], [0.9, 1]);
  const n1Scale = useTransform(progress, [0.79, 0.86], [0.9, 1]);
  const n2Scale = useTransform(progress, [0.81, 0.88], [0.9, 1]);
  const n3Scale = useTransform(progress, [0.83, 0.9], [0.9, 1]);
  const nodeScales = [n0Scale, n1Scale, n2Scale, n3Scale];

  /* ── Status Label Readout ── */
  const label0 = useTransform(progress, [0, 0.18, 0.23], [1, 1, 0]);
  const label1 = useTransform(progress, [0.2, 0.25, 0.46, 0.5], [0, 1, 1, 0]);
  const label2 = useTransform(progress, [0.48, 0.53, 0.72, 0.76], [0, 1, 1, 0]);
  const label3 = useTransform(progress, [0.74, 0.79, 1], [0, 1, 1]);

  return (
    <div
      ref={stageRef}
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
      className="relative h-[clamp(370px,56svh,550px)] w-full overflow-hidden rounded-[var(--radius-xl)] border border-line-strong bg-surface shadow-[0_32px_72px_-42px_rgba(12,29,72,0.28)]"
    >
      {/* Subtle architectural blueprint grid & specular sheen */}
      <div className="bg-grid pointer-events-none absolute inset-0 opacity-45" aria-hidden="true" />
      <motion.div style={{ background: sheenBg }} className="pointer-events-none absolute inset-0 z-10" aria-hidden="true" />

      {/* Top Instrument Header */}
      <div className="relative z-20 flex items-center justify-between border-b border-line bg-elevated/85 px-4 py-2.5 sm:px-6">
        <div className="flex items-center gap-2.5">
          <QevnaroLogoMark height={16} />
          <span className="t-micro text-fg-muted">System architecture</span>
        </div>
        <div className="relative h-4 w-44 text-right font-mono text-[10px] uppercase tracking-[0.14em] text-brand-sky">
          <motion.span style={{ opacity: label0 }} className="absolute right-0 top-0 whitespace-nowrap">
            00 · Brand Blueprint
          </motion.span>
          <motion.span style={{ opacity: label1 }} className="absolute right-0 top-0 whitespace-nowrap">
            01 · Build &amp; Ship
          </motion.span>
          <motion.span style={{ opacity: label2 }} className="absolute right-0 top-0 whitespace-nowrap">
            02 · Search &amp; Growth
          </motion.span>
          <motion.span style={{ opacity: label3 }} className="absolute right-0 top-0 whitespace-nowrap">
            03 · AI Orchestration
          </motion.span>
        </div>
      </div>

      {/* Stage Workspace */}
      <div className="relative h-[calc(100%-41px)] w-full overflow-hidden">
        {/* ════════════ ACT 0: CONSTELLATION BLUEPRINT + INTERACTIVE PRODUCT PEEKS ════════════ */}
        <motion.div
          style={{ opacity: act0Opacity, scale: act0Scale, pointerEvents: act0Pe }}
          className="absolute inset-0 flex items-center justify-center p-5 will-change-transform sm:p-8"
        >
          {/* SVG Tether Lines connecting Center to Product Cards */}
          <svg viewBox="0 0 640 400" className="pointer-events-none absolute inset-0 h-full w-full text-line-strong" aria-hidden="true">
            <line x1="320" y1="200" x2="480" y2="95" stroke="currentColor" strokeWidth="1" strokeDasharray="3 4" />
            <line x1="320" y1="200" x2="160" y2="305" stroke="currentColor" strokeWidth="1" strokeDasharray="3 4" />
            <circle cx="480" cy="95" r="3" fill="#3175FE" />
            <circle cx="160" cy="305" r="3" fill="#3175FE" />
          </svg>

          {/* Concentric rotating coordinate rings with compass ticks */}
          <div className="pointer-events-none relative flex items-center justify-center" aria-hidden="true">
            <motion.svg
              viewBox="0 0 340 340"
              className="h-[250px] w-[250px] text-line-strong sm:h-[320px] sm:w-[320px]"
              animate={reduce ? undefined : { rotate: 360 }}
              transition={{ duration: 54, repeat: Infinity, ease: 'linear' }}
            >
              <circle cx="170" cy="170" r="154" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="4 6" />
              <circle cx="170" cy="170" r="122" fill="none" stroke="#3175FE" strokeOpacity="0.22" strokeWidth="1" />
              <text x="170" y="11" textAnchor="middle" fill="currentColor" className="font-mono text-[8px]">00°</text>
              <text x="329" y="173" textAnchor="end" fill="currentColor" className="font-mono text-[8px]">90°</text>
              <text x="170" y="336" textAnchor="middle" fill="currentColor" className="font-mono text-[8px]">180°</text>
              <text x="11" y="173" textAnchor="start" fill="currentColor" className="font-mono text-[8px]">270°</text>
            </motion.svg>

            {/* Qevnaro Geometric Hex Mark */}
            <motion.div
              style={{ x: px, y: py }}
              className="absolute flex items-center justify-center rounded-3xl border border-line-strong bg-canvas/95 p-7 shadow-[0_24px_50px_-28px_rgba(12,29,72,0.3)] sm:p-9"
            >
              <svg viewBox="0 0 117 107" className="h-24 w-auto overflow-visible sm:h-28">
                <path d={QEVNARO_NAVY_PATH} fill="#0C1D48" />
                <motion.path style={{ y: chevronDrop }} d={QEVNARO_CHEVRON_PATH} fill="#3175FE" />
              </svg>
            </motion.div>
          </div>

          {/* Interactive Product Card 1: Pulse n Care */}
          <motion.div
            style={{ x: pxInverse, y: peekTopY }}
            className="absolute right-4 top-4 w-[186px] sm:right-7 sm:top-5 sm:w-[234px]"
          >
            <Link
              to="/work/pulsencare"
              data-cursor="View"
              className="group block overflow-hidden rounded-xl border border-line-strong bg-surface shadow-[0_20px_40px_-22px_rgba(12,29,72,0.28)] transition-[border-color,transform] duration-300 hover:-translate-y-0.5 hover:border-brand-blue/50"
            >
              <div className="flex items-center justify-between border-b border-line bg-elevated px-2.5 py-1.5">
                <span className="font-mono text-[10px] text-fg-muted">pulsencare.com</span>
                <span className="flex items-center gap-1 font-mono text-[9px] font-medium text-ok">
                  <i className="h-1.5 w-1.5 rounded-full bg-ok" /> LIVE
                </span>
              </div>
              <img
                src="/assets/work/pulsencare-desktop.webp"
                alt="Pulse n Care web platform"
                width={1440}
                height={900}
                loading="eager"
                decoding="async"
                className="aspect-[16/10] w-full object-cover object-top"
              />
              <div className="border-t border-line bg-canvas/90 px-2.5 py-1.5 font-mono text-[9px] text-fg-soft">
                Healthcare · WebRTC + Dispatch
              </div>
            </Link>
          </motion.div>

          {/* Interactive Product Card 2: MenusQR */}
          <motion.div
            style={{ x: pxInverse, y: peekBotY }}
            className="absolute bottom-4 left-4 w-[176px] sm:bottom-5 sm:left-7 sm:w-[224px]"
          >
            <Link
              to="/work/menusqr"
              data-cursor="View"
              className="group block overflow-hidden rounded-xl border border-line-strong bg-surface shadow-[0_20px_40px_-22px_rgba(12,29,72,0.28)] transition-[border-color,transform] duration-300 hover:-translate-y-0.5 hover:border-brand-blue/50"
            >
              <div className="flex items-center justify-between border-b border-line bg-elevated px-2.5 py-1.5">
                <span className="font-mono text-[10px] text-fg-muted">menusqr.in</span>
                <span className="rounded bg-brand-blue/10 px-1.5 py-0.5 font-mono text-[9px] font-medium text-brand-sky">
                  QR PWA
                </span>
              </div>
              <img
                src="/assets/work/menusqr-desktop.webp"
                alt="MenusQR ordering platform"
                width={1440}
                height={900}
                loading="eager"
                decoding="async"
                className="aspect-[16/10] w-full object-cover object-top"
              />
              <div className="border-t border-line bg-canvas/90 px-2.5 py-1.5 font-mono text-[9px] text-fg-soft">
                Hospitality · QR Menu + UPI
              </div>
            </Link>
          </motion.div>
        </motion.div>

        {/* ════════════ ACT 1: 01 BUILD — CAD WIREFRAME WIPE + PRODUCT TOGGLE ════════════ */}
        <motion.div
          style={{ opacity: act1Opacity, y: act1Y, scale: act1Scale, pointerEvents: act1Pe }}
          className="absolute inset-0 flex flex-col justify-between p-4 will-change-transform sm:p-6"
        >
          {/* Interactive Product Toggle Bar */}
          <div className="flex items-center justify-between gap-2">
            <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-fg-muted">
              Grid 12 · 1440px blueprint
            </span>
            <div className="flex items-center gap-1 rounded-full border border-line bg-canvas p-0.5">
              {(['pulsencare', 'menusqr'] as const).map((k) => (
                <button
                  key={k}
                  type="button"
                  onClick={() => setProductKey(k)}
                  className={`rounded-full px-2.5 py-1 font-mono text-[10px] font-medium transition-colors ${
                    productKey === k ? 'bg-brand-navy text-white' : 'text-fg-soft hover:text-fg'
                  }`}
                >
                  {BUILD_PRODUCTS[k].name}
                </button>
              ))}
            </div>
          </div>

          <div className="relative my-auto flex items-center">
            {/* Primary Browser Frame with Detailed CAD Wireframe -> Scanner Wash -> Live Product */}
            <div className="relative w-[84%] overflow-hidden rounded-2xl border border-line-strong bg-surface shadow-[0_28px_60px_-32px_rgba(12,29,72,0.35)] sm:w-[78%]">
              <div className="flex items-center gap-2 border-b border-line bg-elevated px-3.5 py-2">
                <span className="flex gap-1.5" aria-hidden="true">
                  <i className="h-2 w-2 rounded-full bg-line-strong" />
                  <i className="h-2 w-2 rounded-full bg-line-strong" />
                  <i className="h-2 w-2 rounded-full bg-line-strong" />
                </span>
                <span className="mx-auto truncate rounded-full bg-surface px-3 py-0.5 font-mono text-[10px] text-fg-muted">
                  {product.host}
                </span>
                <span className="w-8" aria-hidden="true" />
              </div>

              <div className="relative aspect-[16/10] w-full bg-canvas">
                {/* Detailed Architectural CAD Wireframe */}
                <svg viewBox="0 0 640 400" className="absolute inset-0 h-full w-full text-brand-navy/30" aria-hidden="true">
                  {/* Column Guides */}
                  {[160, 320, 480].map((x) => (
                    <motion.line
                      key={x}
                      x1={x} y1="12" x2={x} y2="388"
                      stroke="currentColor" strokeOpacity="0.28" strokeWidth="1" strokeDasharray="3 5"
                      style={{ pathLength: wireDraw }}
                    />
                  ))}
                  {/* Header Nav Schematic */}
                  <motion.rect
                    x="24" y="20" width="592" height="40" rx="8"
                    fill="none" stroke="currentColor" strokeWidth="1.4"
                    style={{ pathLength: wireDraw }}
                  />
                  {/* Hero Typography & CTA Blocks */}
                  <motion.rect
                    x="24" y="80" width="320" height="196" rx="12"
                    fill="none" stroke="#3175FE" strokeOpacity="0.55" strokeWidth="1.5"
                    style={{ pathLength: wireDraw }}
                  />
                  <motion.path
                    d="M 44 114 L 284 114 M 44 142 L 310 142 M 44 170 L 230 170"
                    fill="none" stroke="#3175FE" strokeOpacity="0.45" strokeWidth="3" strokeLinecap="round"
                    style={{ pathLength: wireDraw }}
                  />
                  <motion.rect
                    x="44" y="204" width="124" height="36" rx="18"
                    fill="none" stroke="#0C1D48" strokeOpacity="0.45" strokeWidth="1.5"
                    style={{ pathLength: wireDraw }}
                  />
                  {/* Stage Mockup Wireframe */}
                  <motion.rect
                    x="364" y="80" width="252" height="196" rx="12"
                    fill="none" stroke="currentColor" strokeWidth="1.4" strokeDasharray="5 4"
                    style={{ pathLength: wireDraw }}
                  />
                  {/* Footer Grid Cards */}
                  {[24, 228, 432].map((x) => (
                    <motion.rect
                      key={x}
                      x={x} y="296" width="184" height="80" rx="10"
                      fill="none" stroke="currentColor" strokeOpacity="0.4" strokeWidth="1.3"
                      style={{ pathLength: wireDraw }}
                    />
                  ))}
                </svg>

                {/* Live Product Revealed via Scroll-Driven Clip Wipe */}
                <motion.div style={{ clipPath: scanClip }} className="absolute inset-0 will-change-transform">
                  <img
                    src={product.desktop}
                    alt={`${product.name} desktop screen`}
                    width={1440}
                    height={900}
                    loading="eager"
                    decoding="async"
                    className="h-full w-full object-cover object-top"
                  />
                </motion.div>

                {/* Electric-Blue Scanner Laser Wash */}
                <motion.div
                  style={{ top: scanBeamY, opacity: scanBeamOpacity }}
                  className="pointer-events-none absolute inset-x-0 -translate-y-full will-change-transform"
                  aria-hidden="true"
                >
                  <div className="h-12 w-full bg-gradient-to-t from-brand-blue/25 to-transparent" />
                  <div className="h-[2px] w-full bg-brand-blue shadow-[0_0_16px_rgba(49,117,254,0.9)]" />
                </motion.div>
              </div>
            </div>

            {/* Companion Mobile Frame: Tall Scroll */}
            <motion.div
              style={{ y: phoneEnterY }}
              className="absolute -bottom-3 right-0 w-[26%] min-w-[92px] max-w-[144px] overflow-hidden rounded-[1.5rem] border-[5px] border-[#11131a] bg-[#11131a] shadow-[0_28px_50px_-20px_rgba(12,29,72,0.5)] will-change-transform sm:right-2"
            >
              <div className="aspect-[6/13] overflow-hidden rounded-[1.1rem] bg-surface">
                <motion.img
                  style={{ y: phoneScrollY }}
                  src={product.mobile}
                  alt={`${product.name} mobile view`}
                  width={600}
                  height={1300}
                  loading="eager"
                  decoding="async"
                  className="w-full object-cover object-top will-change-transform"
                />
              </div>
            </motion.div>
          </div>

          {/* Real Shipped Stack Pills */}
          <motion.div style={{ y: stackY, opacity: stackOpacity }} className="mt-2 flex flex-wrap items-center gap-1.5">
            <span className="t-micro mr-1 text-fg-muted">Shipped stack</span>
            {product.stack.map((chip) => (
              <span
                key={chip}
                className="rounded-full border border-line-strong bg-canvas px-2.5 py-0.5 font-mono text-[10px] text-fg-soft"
              >
                {chip}
              </span>
            ))}
          </motion.div>
        </motion.div>

        {/* ════════════ ACT 2: 02 GROW — GRADIENT AREA CURVES & GEO CITATION ════════════ */}
        <motion.div
          style={{ opacity: act2Opacity, y: act2Y }}
          className="pointer-events-none absolute inset-0 flex flex-col p-4 will-change-transform sm:p-6"
        >
          <div className="flex h-full flex-col justify-between rounded-2xl border border-line bg-canvas/85 p-3.5 sm:p-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="t-micro text-fg-muted">Compounding discovery trajectory</span>
              <div className="flex items-center gap-4 font-mono text-[10px] text-fg-soft">
                <span className="flex items-center gap-1.5">
                  <i className="h-2 w-2 rounded-full bg-brand-blue" /> SEO &amp; AI Search
                </span>
                <span className="flex items-center gap-1.5">
                  <i className="h-2 w-2 rounded-full bg-brand-navy" /> Paid Enquiries
                </span>
              </div>
            </div>

            <div className="relative my-1 h-[38%] min-h-[104px] w-full">
              <svg viewBox="0 0 600 165" className="h-full w-full overflow-visible">
                <defs>
                  <linearGradient id="qev-seo-area" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#3175FE" stopOpacity="0.22" />
                    <stop offset="100%" stopColor="#3175FE" stopOpacity="0" />
                  </linearGradient>
                </defs>
                {/* Baseline grid */}
                {[26, 66, 106, 146].map((y) => (
                  <line key={y} x1="0" y1={y} x2="600" y2={y} stroke="#E8E7E2" strokeWidth="1" strokeDasharray="3 5" />
                ))}
                {/* Paid Acquisition Curve */}
                <motion.path
                  d="M 10 138 C 140 126, 260 104, 410 84 C 495 73, 550 66, 590 58"
                  fill="none"
                  stroke="#0C1D48"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  style={{ pathLength: curveNavy }}
                />
                {/* Shaded Gradient Under Organic Curve */}
                <motion.path
                  d="M 10 146 C 130 144, 235 126, 345 92 C 445 58, 520 32, 590 12 L 590 146 L 10 146 Z"
                  fill="url(#qev-seo-area)"
                  style={{ clipPath: areaClip }}
                />
                {/* Organic SEO + GEO Compounding Curve */}
                <motion.path
                  d="M 10 146 C 130 144, 235 126, 345 92 C 445 58, 520 32, 590 12"
                  fill="none"
                  stroke="#3175FE"
                  strokeWidth="3"
                  strokeLinecap="round"
                  style={{ pathLength: curveBlue }}
                />
                {/* Peak Tracer Head */}
                <motion.g style={{ opacity: tipOpacity }}>
                  <circle cx="590" cy="12" r="8" fill="#3175FE" fillOpacity="0.22" />
                  <circle cx="590" cy="12" r="4" fill="#3175FE" stroke="#ffffff" strokeWidth="1.5" />
                </motion.g>
              </svg>
              <div className="flex justify-between font-mono text-[9px] uppercase tracking-wider text-fg-muted">
                <span>Launch</span>
                <span>Month 3</span>
                <span>Month 6</span>
                <span className="text-brand-sky">Compounding</span>
              </div>
            </div>

            {/* 4 Connected Milestones */}
            <div className="grid grid-cols-2 gap-2.5">
              {GROW_MILESTONES.map((m, idx) => {
                const Icon = m.icon;
                return (
                  <motion.div
                    key={m.n}
                    style={{ opacity: milestoneOpacities[idx] }}
                    className={`rounded-xl border p-2.5 sm:p-3 ${
                      m.badge
                        ? 'border-brand-blue/40 bg-surface shadow-[0_12px_26px_-18px_rgba(49,117,254,0.45)]'
                        : 'border-line bg-surface'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[10px] font-medium text-brand-sky">{m.n}</span>
                      {m.badge ? (
                        <span className="rounded-full bg-brand-blue/10 px-2 py-0.5 font-mono text-[9px] font-medium text-brand-sky">
                          {m.badge}
                        </span>
                      ) : (
                        <Icon className="h-3.5 w-3.5 text-brand-blue" />
                      )}
                    </div>
                    <p className="mt-1 font-display text-xs font-medium text-fg sm:text-sm">{m.title}</p>
                    <p className="mt-0.5 text-[11px] leading-snug text-fg-muted">{m.sub}</p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </motion.div>

        {/* ════════════ ACT 3: 03 AUTOMATE — 90-DEGREE BUS CIRCUIT & PACKETS ════════════ */}
        <motion.div
          style={{ opacity: act3Opacity, y: act3Y }}
          className="pointer-events-none absolute inset-0 flex items-center justify-center p-4 will-change-transform sm:p-6"
        >
          <div className="relative h-full w-full overflow-hidden rounded-2xl border border-line bg-canvas/85">
            {/* Scroll-Drawn 90-Degree Rounded Architectural Bus Traces */}
            <svg viewBox="0 0 640 380" preserveAspectRatio="none" className="absolute inset-0 h-full w-full">
              {BUS_PATHS.map((d, i) => (
                <g key={i}>
                  <motion.path
                    d={d}
                    fill="none"
                    stroke="#D5D3CC"
                    strokeWidth="2"
                    style={{ pathLength: circuitDraw }}
                  />
                  <motion.path
                    d={d}
                    fill="none"
                    stroke="#3175FE"
                    strokeWidth="2"
                    className={reduce ? undefined : 'dash-flow'}
                    style={{ pathLength: circuitDraw }}
                  />
                  {!reduce && (
                    <motion.circle r="3.5" fill="#3175FE" style={{ opacity: packetOpacity }}>
                      <animateMotion dur={`${2.4 + i * 0.35}s`} repeatCount="indefinite" path={d} />
                    </motion.circle>
                  )}
                </g>
              ))}
            </svg>

            {/* Center Qevnaro Orchestrator Core */}
            <motion.div
              style={{ scale: coreScale }}
              className="absolute left-1/2 top-1/2 z-10 -translate-x-1/2 -translate-y-1/2 will-change-transform"
            >
              <div className="flex flex-col items-center rounded-2xl border border-brand-navy bg-brand-navy px-5 py-4 text-white shadow-[0_24px_48px_-20px_rgba(12,29,72,0.6)]">
                <div className="flex items-center gap-2">
                  <Cpu className="h-4 w-4 text-[#7FA8FF]" />
                  <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-white/75">Core Router</span>
                </div>
                <div className="mt-2 rounded-xl bg-white/10 p-2.5">
                  <svg viewBox="0 0 117 107" className="h-9 w-auto">
                    <path d={QEVNARO_NAVY_PATH} fill="#ffffff" />
                    <path d={QEVNARO_CHEVRON_PATH} fill="#3175FE" />
                  </svg>
                </div>
                <span className="mt-2 flex items-center gap-1 font-mono text-[10px] text-[#7FA8FF]">
                  <CheckCircle2 className="h-3 w-3" /> Audit-logged
                </span>
              </div>
            </motion.div>

            {/* 4 Orbiting Automation Stations */}
            {AUTO_NODES.map((node, i) => {
              const Icon = node.icon;
              return (
                <motion.div
                  key={node.n}
                  style={{ scale: nodeScales[i] }}
                  className={`absolute z-10 w-[43%] max-w-[215px] rounded-xl border p-3 shadow-[0_14px_32px_-20px_rgba(12,29,72,0.28)] will-change-transform sm:p-3.5 ${
                    node.dark
                      ? 'border-brand-navy bg-brand-navy text-white'
                      : 'border-line-strong bg-surface text-fg'
                  } ${node.pos}`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className={`font-mono text-[10px] ${node.dark ? 'text-[#7FA8FF]' : 'text-brand-sky'}`}>
                      {node.n}
                    </span>
                    {node.dark ? (
                      <div className="relative h-5 w-24 shrink-0 text-right font-mono text-[9px] uppercase tracking-wider">
                        <motion.span
                          style={{ opacity: gatePendingOpacity }}
                          className="absolute right-0 top-0 inline-block whitespace-nowrap rounded-full bg-white/10 px-2 py-0.5 leading-none text-white/75"
                        >
                          Review
                        </motion.span>
                        <motion.span
                          style={{ opacity: gateApprovedOpacity }}
                          className="absolute right-0 top-0 inline-block whitespace-nowrap rounded-full bg-[#4ADE80]/15 px-2 py-0.5 leading-none text-[#4ADE80]"
                        >
                          Approved ✓
                        </motion.span>
                      </div>
                    ) : (
                      <Icon className="h-3.5 w-3.5 text-brand-blue" />
                    )}
                  </div>
                  <p className="mt-1.5 font-display text-xs font-medium sm:text-sm">{node.title}</p>
                  <p className={`mt-0.5 text-[11px] leading-snug ${node.dark ? 'text-white/75' : 'text-fg-muted'}`}>
                    {node.sub}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default HeroScrollCanvas;
