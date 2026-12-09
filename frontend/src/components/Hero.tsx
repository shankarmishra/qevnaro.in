import React, { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useMotionValueEvent, useScroll, useSpring, useTransform, type MotionValue } from 'framer-motion';
import { ArrowDown, ArrowRight, Bot, Code2, TrendingUp } from 'lucide-react';
import { Button } from './ui/Button';
import { Magnetic } from './ui/Magnetic';
import { Eyebrow, Reveal } from './ui/Reveal';
import { SplitText } from './ui/SplitText';
import { HeroScrollCanvas } from './hero/HeroScrollCanvas';
import { projects } from '../lib/projects';
import { DUR, EASE } from '../lib/motion';
import { useMedia } from '../lib/useVisible';

const CHAPTERS = [
  {
    n: '01',
    label: 'Build',
    at: [0.19, 0.25, 0.45, 0.51] as [number, number, number, number],
    title: 'Designed and engineered in-house.',
    body: 'Websites, apps and stores, from first wireframe to live deployment, by one team.',
    tags: ['UI/UX Systems', 'React & Apps', 'E-commerce', 'Clean Handover'],
    jump: 0.34,
  },
  {
    n: '02',
    label: 'Grow',
    at: [0.47, 0.53, 0.71, 0.77] as [number, number, number, number],
    title: 'Search, ads and content that compound.',
    body: 'Technical SEO, AI search visibility (GEO) and paid campaigns, measured against enquiries.',
    tags: ['Technical SEO', 'GEO / AI Citations', 'Paid Media', 'Analytics'],
    jump: 0.62,
  },
  {
    n: '03',
    label: 'Automate',
    at: [0.73, 0.79, 1, 1] as [number, number, number, number],
    title: 'AI agents that take over the busywork.',
    body: 'Follow-ups, document Q&A and CRM reporting handled automatically, with a person in the loop.',
    tags: ['Grounded RAG', 'Lead Routing', 'CRM Sync', 'Human Gate'],
    jump: 0.88,
  },
];

const MOBILE_PILLARS = [
  { n: '01', label: 'Build', title: 'Designed and engineered in-house.', body: CHAPTERS[0].body, icon: Code2 },
  { n: '02', label: 'Grow', title: 'Search, ads and content that compound.', body: CHAPTERS[1].body, icon: TrendingUp },
  { n: '03', label: 'Automate', title: 'AI agents that take over the busywork.', body: CHAPTERS[2].body, icon: Bot },
];

const ChapterNarrative: React.FC<{
  c: (typeof CHAPTERS)[number];
  p: MotionValue<number>;
  isLast?: boolean;
}> = ({ c, p, isLast }) => {
  const opacity = useTransform(p, c.at, isLast ? [0, 1, 1, 1] : [0, 1, 1, 0]);
  const y = useTransform(p, [c.at[0], c.at[1], c.at[2], c.at[3]], isLast ? [28, 0, 0, 0] : [28, 0, 0, -24]);
  const fill = useTransform(p, [c.at[1], c.at[2]], [0, 1]);
  const pe = useTransform(p, (v) => (v >= c.at[0] && (isLast || v <= c.at[3]) ? 'auto' : 'none'));

  return (
    <motion.div
      style={{ opacity, y, pointerEvents: pe }}
      className="absolute inset-x-0 top-1/2 -translate-y-1/2 will-change-transform"
    >
      <div className="flex items-center gap-4">
        <span className="serif-accent text-5xl leading-none text-brand-blue xl:text-6xl">{c.n}</span>
        <span className="relative block h-px w-16 overflow-hidden bg-line-strong">
          <motion.span style={{ scaleX: fill }} className="absolute inset-0 origin-left bg-brand-navy" />
        </span>
        <span className="t-micro text-fg-muted">{c.label}</span>
      </div>
      <h2 className="t-h1 mt-4 text-fg">{c.title}</h2>
      <p className="t-lead mt-4 max-w-md text-fg-soft">{c.body}</p>
      <ul className="mt-5 flex flex-wrap gap-2">
        {c.tags.map((tag) => (
          <li key={tag} className="rounded-full border border-line-strong bg-surface px-3 py-1 text-xs font-medium text-fg-soft">
            {tag}
          </li>
        ))}
      </ul>
      {isLast && (
        <div className="mt-6 flex flex-wrap items-center gap-3">
          <Button to="/contact">Start a project</Button>
          <Button to="/agents-at-work" variant="outline">
            Agents at work
          </Button>
        </div>
      )}
    </motion.div>
  );
};

/**
 * Mounted only on desktop (>= 1024px) with motion enabled so `useScroll({ target: ref })`
 * always binds directly to the 340vh sticky container on initial mount.
 */
const DesktopScrollHero: React.FC = () => {
  const ref = useRef<HTMLElement>(null);
  const [beat, setBeat] = useState(0);

  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  const smooth = useSpring(scrollYProgress, { stiffness: 180, damping: 32, mass: 0.35 });

  useMotionValueEvent(smooth, 'change', (v) => {
    const next = v < 0.2 ? 0 : v < 0.49 ? 1 : v < 0.75 ? 2 : 3;
    if (next !== beat) setBeat(next);
  });

  const introOpacity = useTransform(smooth, [0, 0.14, 0.21], [1, 1, 0]);
  const introY = useTransform(smooth, [0.12, 0.21], [0, -32]);
  const introPe = useTransform(smooth, (v) => (v < 0.21 ? 'auto' : 'none'));

  const jumpTo = (target: number) => {
    const el = ref.current;
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY;
    const travel = el.offsetHeight - window.innerHeight;
    window.scrollTo({ top: top + travel * target, behavior: 'smooth' });
  };

  return (
    <section ref={ref} data-hero className="relative h-[340vh] border-b border-line bg-canvas" aria-label="Introduction">
      <div className="sticky top-0 flex h-[100svh] flex-col justify-between overflow-hidden pb-5 pt-20 xl:pb-7 xl:pt-24">
        <div className="container-x my-auto grid flex-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Left 5-col Narrative Rail (Strictly isolated from right visual stage) */}
          <div className="relative h-[clamp(370px,56svh,550px)] lg:col-span-5">
            {/* Act 0: Opening Copy & CTAs */}
            <motion.div
              style={{ opacity: introOpacity, y: introY, pointerEvents: introPe }}
              className="absolute inset-x-0 top-1/2 -translate-y-1/2 will-change-transform"
            >
              <div className="fade-up" style={{ animationDelay: '0.05s' }}>
                <Eyebrow>
                  Technology &amp; growth agency<span className="hidden xl:inline"> · India &amp; Worldwide</span>
                </Eyebrow>
              </div>

              <SplitText
                as="h1"
                delay={0.12}
                text="Websites, apps and marketing, built by one team."
                accent="one team."
                className="mt-4 font-display text-[clamp(2.2rem,4.3vw,4.25rem)] font-medium leading-[1.02] tracking-[-0.04em] text-fg"
              />

              <p className="fade-up mt-4 max-w-[32rem] text-[clamp(0.98rem,1.1vw,1.15rem)] leading-relaxed text-fg-soft" style={{ animationDelay: '0.45s' }}>
                Qevnaro designs and builds your website or app, then runs the SEO, ads and AI automation that
                bring customers to it. One partner from first sketch to steady growth.
              </p>

              <div className="fade-up mt-6 flex flex-wrap items-center gap-3" style={{ animationDelay: '0.6s' }}>
                <Magnetic>
                  <Button to="/contact" size="lg">Start a project</Button>
                </Magnetic>
                <Magnetic>
                  <Button to="/work" variant="outline" size="lg" className="bg-surface/90">
                    See our work
                  </Button>
                </Magnetic>
              </div>
            </motion.div>

            {/* Acts 1–3: Scroll-Choreographed Chapters */}
            {CHAPTERS.map((c, idx) => (
              <ChapterNarrative key={c.n} c={c} p={smooth} isLast={idx === CHAPTERS.length - 1} />
            ))}
          </div>

          {/* Right 7-col GPU-Composited 2D Scroll Canvas */}
          <div className="lg:col-span-7">
            <HeroScrollCanvas progress={smooth} />
          </div>
        </div>

        {/* Bottom Interactive Chapter Scrub Rail with Sliding Pill & Progress Bar */}
        <div className="container-x relative z-20 flex items-center justify-between gap-4 border-t border-line pt-3">
          <nav aria-label="Hero chapters" className="flex items-center gap-1 sm:gap-1.5">
            {[
              { idx: 0, label: 'Overview', jump: 0 },
              ...CHAPTERS.map((c, i) => ({ idx: i + 1, label: `${c.n} ${c.label}`, jump: c.jump })),
            ].map((item) => {
              const active = beat === item.idx;
              return (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => jumpTo(item.jump)}
                  className={`relative rounded-full px-3 py-1 font-mono text-[11px] transition-colors ${
                    active ? 'text-white' : 'text-fg-muted hover:text-fg'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="hero-chapter-pill"
                      transition={{ duration: DUR.fast, ease: EASE }}
                      className="absolute inset-0 rounded-full bg-brand-navy"
                      aria-hidden="true"
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </button>
              );
            })}
          </nav>

          <div className="flex items-center gap-4">
            <div className="hidden items-center gap-3 sm:flex" aria-hidden="true">
              <span className="t-micro text-fg-muted">Scroll</span>
              <span className="relative block h-px w-24 overflow-hidden bg-line-strong">
                <motion.span style={{ scaleX: smooth }} className="absolute inset-0 origin-left bg-brand-navy" />
              </span>
            </div>
            <a
              href="#intro"
              className="inline-flex items-center gap-1 font-mono text-[11px] uppercase tracking-[0.12em] text-fg-muted transition-colors hover:text-fg"
            >
              Skip <ArrowDown className="h-3 w-3" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export const Hero: React.FC = () => {
  const desktop = useMedia('(min-width: 1024px) and (prefers-reduced-motion: no-preference)');
  const [mobileIdx, setMobileIdx] = useState(0);
  const mobileProject = projects[mobileIdx] ?? projects[0];

  if (desktop) return <DesktopScrollHero />;

  /* ── Mobile, Tablet, SSR & Reduced-Motion Layout (Interactive showcase, zero CTA overlap) ── */
  return (
    <section data-hero className="relative overflow-hidden border-b border-line bg-canvas pb-16 pt-24 sm:pt-28" aria-label="Introduction">
      <div className="bg-grid pointer-events-none absolute inset-0 opacity-50" aria-hidden="true" />
      <div className="container-x relative z-10">
        <div className="max-w-[42rem]">
          <div className="fade-up" style={{ animationDelay: '0.05s' }}>
            <Eyebrow>Technology &amp; growth agency · India &amp; Worldwide</Eyebrow>
          </div>
          <SplitText
            as="h1"
            delay={0.1}
            text="Websites, apps and marketing, built by one team."
            accent="one team."
            className="t-display mt-5 text-fg"
          />
          <p className="fade-up t-lead mt-5 text-fg-soft" style={{ animationDelay: '0.35s' }}>
            Qevnaro designs and builds your website or app, then runs the SEO, ads and AI automation that
            bring customers to it. One partner from first sketch to steady growth.
          </p>
          <div className="fade-up mt-7 flex flex-col gap-3 sm:flex-row sm:items-center" style={{ animationDelay: '0.45s' }}>
            <Button to="/contact" size="lg" className="w-full sm:w-auto">Start a project</Button>
            <Button to="/work" variant="outline" size="lg" className="w-full bg-surface sm:w-auto">
              See our work
            </Button>
          </div>
        </div>

        {/* Interactive Layered Product Preview Card (strictly below CTAs) */}
        <div className="mt-10 overflow-hidden rounded-[var(--radius-lg)] border border-line-strong bg-surface shadow-[0_20px_50px_-30px_rgba(12,29,72,0.3)]">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line bg-elevated px-4 py-2.5">
            <span className="font-mono text-[10px] uppercase tracking-widest text-fg-muted">Live shipped work</span>
            <div className="flex items-center gap-1 rounded-full border border-line bg-surface p-0.5">
              {projects.map((p, idx) => (
                <button
                  key={p.slug}
                  type="button"
                  onClick={() => setMobileIdx(idx)}
                  className={`rounded-full px-2.5 py-0.5 font-mono text-[10px] font-medium transition-colors ${
                    mobileIdx === idx ? 'bg-brand-navy text-white' : 'text-fg-soft'
                  }`}
                >
                  {p.name}
                </button>
              ))}
            </div>
          </div>
          <div className="relative p-4 pb-8 sm:p-6 sm:pb-10">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={mobileProject.slug}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.22, ease: EASE }}
                className="relative pr-6 sm:pr-14"
              >
                <div className="overflow-hidden rounded-xl border border-line-strong bg-surface shadow-[0_18px_40px_-24px_rgba(12,29,72,0.28)]">
                  <div className="flex items-center gap-2 border-b border-line bg-elevated px-3 py-1.5">
                    <span className="font-mono text-[10px] text-fg-muted">{mobileProject.host}</span>
                  </div>
                  <img
                    src={mobileProject.shots.desktop[0]}
                    alt={`${mobileProject.name} web platform`}
                    width={1440}
                    height={900}
                    loading="eager"
                    className="aspect-[16/10] w-full object-cover object-top"
                  />
                </div>
                <div className="absolute -bottom-4 right-0 w-[26%] min-w-[78px] max-w-[130px] overflow-hidden rounded-[1.2rem] border-[4px] border-[#11131a] bg-[#11131a] shadow-[0_20px_40px_-16px_rgba(12,29,72,0.5)]">
                  <img
                    src={mobileProject.shots.mobile}
                    alt={`${mobileProject.name} mobile view`}
                    width={600}
                    height={1300}
                    loading="eager"
                    className="aspect-[6/13] w-full rounded-[0.9rem] object-cover object-top"
                  />
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
          <div className="flex items-center justify-between border-t border-line bg-canvas/80 px-4 py-2.5 text-xs">
            <span className="text-fg-soft">{mobileProject.category}</span>
            <Link to={mobileProject.path} className="inline-flex items-center gap-1 font-medium text-brand-sky">
              Case study <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>

        {/* Three Accessible Pillars */}
        <div className="mt-6 grid gap-3 sm:grid-cols-3">
          {MOBILE_PILLARS.map((item, i) => {
            const Icon = item.icon;
            return (
              <Reveal key={item.n} delay={i * 0.05} className="rounded-[var(--radius-md)] border border-line bg-surface p-5">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs text-brand-sky">
                    {item.n} · {item.label}
                  </span>
                  <Icon className="h-4 w-4 text-brand-blue" aria-hidden="true" />
                </div>
                <h2 className="mt-2.5 font-display text-lg font-medium leading-snug text-fg">{item.title}</h2>
                <p className="mt-1.5 text-sm leading-relaxed text-fg-soft">{item.body}</p>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Hero;
