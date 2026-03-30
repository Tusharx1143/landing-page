'use client'

import { useRef } from 'react'
import { motion, useScroll, useTransform, useInView } from 'framer-motion'

// ─────────────────────────────────────────────
// Data
// ─────────────────────────────────────────────

const FEATURES = [
  {
    num: '01',
    tag: 'Core Engine',
    title: 'Intelligent Routing',
    body: 'The neural graph engine maps every dependency in your workflow, dynamically rerouting tasks the moment a bottleneck forms — before your team notices.',
  },
  {
    num: '02',
    tag: 'Performance',
    title: 'Zero-Latency Sync',
    body: 'State propagates across your entire pipeline in under 8ms. No polling, no webhooks. Pure reactive architecture built for the edge.',
  },
  {
    num: '03',
    tag: 'Intelligence',
    title: 'Predictive Scaling',
    body: 'Our ML forecasting layer anticipates load 4 hours ahead, provisioning resources before your users ever feel a thing.',
  },
  {
    num: '04',
    tag: 'Compliance',
    title: 'Audit Fabric',
    body: 'Every state transition, every decision, every millisecond — woven into an immutable audit trail you can query like a database.',
  },
] as const

const PRICING = [
  {
    tier: 'Seed',
    price: '0',
    period: 'forever',
    tagline: 'For builders proving the concept.',
    perks: ['3 active workflows', '100k events / mo', 'Community support', '7-day replay'],
    cta: 'Start free',
    featured: false,
  },
  {
    tier: 'Studio',
    price: '149',
    period: 'per month',
    tagline: 'For teams that ship fast.',
    perks: ['Unlimited workflows', '10M events / mo', 'Priority support', '90-day replay', 'Custom webhooks', 'SSO'],
    cta: 'Start 14-day trial',
    featured: true,
  },
  {
    tier: 'Orbit',
    price: '490',
    period: 'per month',
    tagline: 'For operations at scale.',
    perks: ['Everything in Studio', 'Unlimited events', 'Dedicated SRE', '1-yr replay', 'On-prem option', 'SLA 99.99%'],
    cta: 'Talk to us',
    featured: false,
  },
] as const

const TICKER_ITEMS = ['WORKFLOW AUTOMATION', 'PREDICTIVE AI', 'ZERO LATENCY', 'AUDIT FABRIC', 'INTELLIGENT ROUTING', 'REACTIVE SYNC']

// ─────────────────────────────────────────────
// Animation constants
// ─────────────────────────────────────────────

const EASE = [0.16, 1, 0.3, 1] as const

function fadeUp(delay = 0) {
  return {
    hidden: { opacity: 0, y: 38 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.85, ease: EASE, delay } },
  }
}

function fadeIn(delay = 0) {
  return {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { duration: 0.6, delay } },
  }
}

function useReveal(margin = '-8% 0px') {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: margin as Parameters<typeof useInView>[1]['margin'] })
  return { ref, inView }
}

// ─────────────────────────────────────────────
// Nav
// ─────────────────────────────────────────────

function Nav() {
  return (
    <motion.nav
      className="m-nav"
      initial={{ opacity: 0, y: -24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: EASE, delay: 0.15 }}
    >
      <span className="m-nav__logo">MERIDIAN</span>
      <div className="m-nav__links">
        <a href="#">Product</a>
        <a href="#">Pricing</a>
        <a href="#">Docs</a>
        <a href="#">Blog</a>
      </div>
      <a href="#" className="m-nav__cta">Get access →</a>
    </motion.nav>
  )
}

// ─────────────────────────────────────────────
// Hero
// ─────────────────────────────────────────────

function Hero() {
  const heroRef = useRef(null)
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] })
  const yOrb1 = useTransform(scrollYProgress, [0, 1], ['0%', '30%'])
  const yOrb2 = useTransform(scrollYProgress, [0, 1], ['0%', '15%'])
  const yContent = useTransform(scrollYProgress, [0, 1], ['0%', '12%'])
  const opacityContent = useTransform(scrollYProgress, [0, 0.7], [1, 0])

  return (
    <section ref={heroRef} className="m-hero">
      {/* Background orbs */}
      <div className="m-hero__bg" aria-hidden>
        <motion.div className="m-orb m-orb--1" style={{ y: yOrb1 }} />
        <motion.div className="m-orb m-orb--2" style={{ y: yOrb2 }} />
        <motion.div className="m-orb m-orb--3" style={{ y: yOrb1 }} />
      </div>

      <motion.div className="m-hero__inner" style={{ y: yContent, opacity: opacityContent }}>
        {/* Eyebrow pill */}
        <motion.p className="m-eyebrow" {...fadeIn(0.2)} initial="hidden" animate="visible">
          <span className="m-dot" />
          Workflow Orchestration — Now with Predictive AI
        </motion.p>

        {/* Headline */}
        <motion.h1
          className="m-hero__h1"
          initial="hidden"
          animate="visible"
          variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.11 } } }}
        >
          {[
            { text: 'Orchestrate', italic: true },
            { text: 'the future', italic: false },
            { text: 'of work.', italic: true },
          ].map(({ text, italic }) => (
            <motion.span
              key={text}
              className={italic ? 'm-hero__line m-hero__line--italic' : 'm-hero__line'}
              variants={fadeUp(0)}
            >
              {text}
            </motion.span>
          ))}
        </motion.h1>

        {/* Sub */}
        <motion.p className="m-hero__sub" {...fadeUp(0.55)} initial="hidden" animate="visible">
          Meridian connects every system, predicts every bottleneck, and routes every task —
          before your teams know they need it.
        </motion.p>

        {/* CTAs */}
        <motion.div className="m-hero__actions" {...fadeUp(0.7)} initial="hidden" animate="visible">
          <a href="#" className="m-btn m-btn--primary">Get early access</a>
          <a href="#" className="m-btn m-btn--ghost">Watch 2-min demo →</a>
        </motion.div>

        {/* Stats strip */}
        <motion.div className="m-hero__stats" {...fadeUp(0.85)} initial="hidden" animate="visible">
          {([['8ms', 'Sync latency'], ['99.99%', 'Uptime SLA'], ['4h', 'Predict horizon']] as const).map(([v, l]) => (
            <div key={l} className="m-stat">
              <span className="m-stat__val">{v}</span>
              <span className="m-stat__lbl">{l}</span>
            </div>
          ))}
        </motion.div>
      </motion.div>

      {/* Scroll hint */}
      <motion.div
        className="m-scroll-hint"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
        aria-hidden
      >
        ↓
      </motion.div>
    </section>
  )
}

// ─────────────────────────────────────────────
// Ticker
// ─────────────────────────────────────────────

function Ticker() {
  const items = [...TICKER_ITEMS, ...TICKER_ITEMS]
  return (
    <div className="m-ticker" aria-hidden>
      <div className="m-ticker__track">
        {items.map((item, i) => (
          <span key={i} className="m-ticker__item">
            {item} <span className="m-ticker__dot">✦</span>
          </span>
        ))}
      </div>
    </div>
  )
}

// ─────────────────────────────────────────────
// Features
// ─────────────────────────────────────────────

function FeatureCard({ feature, index }: { feature: typeof FEATURES[number]; index: number }) {
  const { ref, inView } = useReveal()
  const fromLeft = index % 2 === 0

  return (
    <motion.article
      ref={ref}
      className="m-feat"
      initial={{ opacity: 0, x: fromLeft ? -52 : 52 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.9, ease: EASE, delay: 0.05 }}
      whileHover={{ y: -5, transition: { duration: 0.22 } }}
    >
      <span className="m-feat__num" aria-hidden>{feature.num}</span>
      <span className="m-feat__tag">{feature.tag}</span>
      <h3 className="m-feat__title">{feature.title}</h3>
      <p className="m-feat__body">{feature.body}</p>
    </motion.article>
  )
}

function Features() {
  const { ref, inView } = useReveal()

  return (
    <section className="m-features">
      <motion.div
        ref={ref}
        initial="hidden"
        animate={inView ? 'visible' : 'hidden'}
        className="m-section-head"
      >
        <motion.span className="m-label" variants={fadeIn(0)}>CAPABILITIES</motion.span>
        <motion.h2 className="m-section-h2" variants={fadeUp(0.08)}>
          Built for the edge<br />of what&apos;s possible.
        </motion.h2>
      </motion.div>

      <div className="m-features__grid">
        {FEATURES.map((f, i) => <FeatureCard key={f.num} feature={f} index={i} />)}
      </div>
    </section>
  )
}

// ─────────────────────────────────────────────
// Pricing
// ─────────────────────────────────────────────

function PricingCard({ plan, index }: { plan: typeof PRICING[number]; index: number }) {
  const { ref, inView } = useReveal()

  return (
    <motion.div
      ref={ref}
      className={`m-plan${plan.featured ? ' m-plan--featured' : ''}`}
      initial={{ opacity: 0, y: 56 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.85, ease: EASE, delay: index * 0.1 }}
      whileHover={{ y: plan.featured ? -3 : -6, transition: { duration: 0.22 } }}
    >
      {plan.featured && <span className="m-plan__badge">Most popular</span>}
      <div className="m-plan__tier">{plan.tier}</div>
      <div className="m-plan__price">
        <sup>$</sup>
        {plan.price}
        <sub>/{plan.period}</sub>
      </div>
      <p className="m-plan__tagline">{plan.tagline}</p>
      <ul className="m-plan__perks">
        {plan.perks.map(p => (
          <li key={p}><span aria-hidden>✦</span> {p}</li>
        ))}
      </ul>
      <a href="#" className={`m-plan__cta${plan.featured ? ' m-plan__cta--featured' : ''}`}>
        {plan.cta}
      </a>
    </motion.div>
  )
}

function Pricing() {
  const { ref, inView } = useReveal()

  return (
    <section className="m-pricing">
      <motion.div
        ref={ref}
        initial="hidden"
        animate={inView ? 'visible' : 'hidden'}
        className="m-section-head"
      >
        <motion.span className="m-label" variants={fadeIn(0)}>PRICING</motion.span>
        <motion.h2 className="m-section-h2" variants={fadeUp(0.08)}>
          Simple, honest pricing.<br />No surprises.
        </motion.h2>
      </motion.div>

      <div className="m-pricing__grid">
        {PRICING.map((plan, i) => <PricingCard key={plan.tier} plan={plan} index={i} />)}
      </div>
    </section>
  )
}

// ─────────────────────────────────────────────
// Footer
// ─────────────────────────────────────────────

function Footer() {
  const { ref, inView } = useReveal('-2% 0px')

  return (
    <motion.footer
      ref={ref}
      className="m-footer"
      initial={{ opacity: 0 }}
      animate={inView ? { opacity: 1 } : {}}
      transition={{ duration: 1 }}
    >
      <div className="m-footer__top">
        <div className="m-footer__brand">
          <span className="m-footer__logo">MERIDIAN</span>
          <p>The intelligent layer between<br />your systems and your goals.</p>
        </div>
        <div className="m-footer__cols">
          {[
            { head: 'Product', links: ['Features', 'Pricing', 'Changelog', 'Roadmap'] },
            { head: 'Company', links: ['About', 'Blog', 'Careers', 'Press'] },
            { head: 'Legal', links: ['Privacy', 'Terms', 'Security', 'Status'] },
          ].map(col => (
            <div key={col.head} className="m-footer__col">
              <span>{col.head}</span>
              {col.links.map(l => <a key={l} href="#">{l}</a>)}
            </div>
          ))}
        </div>
      </div>
      <div className="m-footer__bottom">
        <span>© 2025 Meridian Systems, Inc.</span>
        <span>Crafted with precision</span>
      </div>
    </motion.footer>
  )
}

// ─────────────────────────────────────────────
// Styles
// ─────────────────────────────────────────────

const STYLES = `
/* ── Tokens ── */
.meridian {
  --bg:            #060E08;
  --surface:       #0D1A10;
  --surface-2:     #122016;
  --text:          #EFE9D6;
  --muted:         #7A9080;
  --accent:        #A8FF3E;
  --accent-hover:  #C0FF5C;
  --accent-dim:    rgba(168, 255, 62, 0.10);
  --border:        rgba(239, 233, 214, 0.07);
  --border-strong: rgba(239, 233, 214, 0.14);
  --r:             12px;

  background: var(--bg);
  color: var(--text);
  font-family: var(--font-syne), sans-serif;
  min-height: 100vh;
  overflow-x: hidden;
}

.meridian *, .meridian *::before, .meridian *::after {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

/* ── Nav ── */
.m-nav {
  position: fixed;
  inset: 0 0 auto;
  z-index: 100;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 20px 48px;
  background: linear-gradient(to bottom, rgba(6,14,8,0.92) 0%, transparent 100%);
  backdrop-filter: blur(10px);
}
.m-nav__logo {
  font-weight: 800;
  font-size: 14px;
  letter-spacing: 0.2em;
}
.m-nav__links {
  display: flex;
  gap: 36px;
}
.m-nav__links a {
  font-size: 13px;
  font-weight: 500;
  color: var(--muted);
  text-decoration: none;
  transition: color 0.2s;
}
.m-nav__links a:hover { color: var(--text); }
.m-nav__cta {
  font-size: 13px;
  font-weight: 700;
  color: var(--accent);
  text-decoration: none;
  letter-spacing: 0.03em;
  transition: opacity 0.2s;
}
.m-nav__cta:hover { opacity: 0.75; }

/* ── Hero ── */
.m-hero {
  position: relative;
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  padding: 130px 48px 90px;
}
.m-hero__bg {
  position: absolute;
  inset: 0;
  pointer-events: none;
}
.m-orb {
  position: absolute;
  border-radius: 50%;
  filter: blur(90px);
  will-change: transform;
}
.m-orb--1 {
  width: 560px;
  height: 560px;
  background: radial-gradient(circle, rgba(168,255,62,0.14) 0%, transparent 70%);
  top: -120px;
  right: -80px;
}
.m-orb--2 {
  width: 400px;
  height: 400px;
  background: radial-gradient(circle, rgba(168,255,62,0.08) 0%, transparent 70%);
  bottom: 5%;
  left: -100px;
}
.m-orb--3 {
  width: 240px;
  height: 240px;
  background: radial-gradient(circle, rgba(168,255,62,0.05) 0%, transparent 70%);
  top: 50%;
  left: 40%;
}
.m-hero__inner {
  position: relative;
  z-index: 1;
  max-width: 880px;
  text-align: center;
  will-change: transform, opacity;
}

/* Eyebrow */
.m-eyebrow {
  display: inline-flex;
  align-items: center;
  gap: 9px;
  font-size: 12px;
  font-weight: 500;
  letter-spacing: 0.06em;
  color: var(--muted);
  margin-bottom: 44px;
  border: 1px solid var(--border);
  padding: 6px 16px;
  border-radius: 100px;
  background: rgba(255,255,255,0.02);
}
.m-dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--accent);
  flex-shrink: 0;
  animation: m-pulse 2s infinite;
}
@keyframes m-pulse {
  0%, 100% { opacity: 1; transform: scale(1); }
  50%       { opacity: 0.45; transform: scale(0.82); }
}

/* Heading */
.m-hero__h1 {
  font-family: var(--font-cormorant), Georgia, serif;
  font-size: clamp(70px, 10.5vw, 132px);
  font-weight: 300;
  line-height: 0.93;
  letter-spacing: -0.02em;
  color: var(--text);
  margin-bottom: 36px;
  display: flex;
  flex-direction: column;
  gap: 0;
}
.m-hero__line { display: block; }
.m-hero__line--italic {
  font-style: italic;
  color: var(--accent);
}

/* Sub */
.m-hero__sub {
  font-size: 17px;
  font-weight: 400;
  line-height: 1.68;
  color: var(--muted);
  max-width: 520px;
  margin: 0 auto 44px;
}

/* CTAs */
.m-hero__actions {
  display: flex;
  gap: 14px;
  justify-content: center;
  margin-bottom: 60px;
  flex-wrap: wrap;
}
.m-btn {
  display: inline-flex;
  align-items: center;
  padding: 13px 28px;
  border-radius: 8px;
  font-family: var(--font-syne), sans-serif;
  font-size: 14px;
  font-weight: 600;
  text-decoration: none;
  transition: all 0.2s;
  cursor: pointer;
}
.m-btn--primary {
  background: var(--accent);
  color: #060E08;
}
.m-btn--primary:hover {
  background: var(--accent-hover);
  transform: translateY(-2px);
}
.m-btn--ghost {
  background: transparent;
  color: var(--text);
  border: 1px solid var(--border-strong);
}
.m-btn--ghost:hover {
  border-color: rgba(239,233,214,0.32);
  background: rgba(255,255,255,0.03);
}

/* Stats strip */
.m-hero__stats {
  display: flex;
  border: 1px solid var(--border);
  border-radius: var(--r);
  overflow: hidden;
  max-width: 460px;
  margin: 0 auto;
  background: rgba(255,255,255,0.015);
}
.m-stat {
  flex: 1;
  padding: 20px 20px;
  display: flex;
  flex-direction: column;
  gap: 5px;
  border-right: 1px solid var(--border);
}
.m-stat:last-child { border-right: none; }
.m-stat__val {
  font-family: var(--font-cormorant), serif;
  font-size: 30px;
  font-weight: 400;
  color: var(--accent);
  line-height: 1;
}
.m-stat__lbl {
  font-size: 10px;
  font-weight: 600;
  color: var(--muted);
  letter-spacing: 0.07em;
  text-transform: uppercase;
}

/* Scroll hint */
.m-scroll-hint {
  position: absolute;
  bottom: 36px;
  left: 50%;
  transform: translateX(-50%);
  font-size: 18px;
  color: var(--muted);
  opacity: 0.45;
}

/* ── Ticker ── */
.m-ticker {
  overflow: hidden;
  border-top: 1px solid var(--border);
  border-bottom: 1px solid var(--border);
  background: rgba(255,255,255,0.012);
  padding: 14px 0;
}
.m-ticker__track {
  display: flex;
  width: max-content;
  animation: m-ticker 28s linear infinite;
}
.m-ticker__item {
  white-space: nowrap;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.2em;
  color: var(--muted);
  padding: 0 32px;
  text-transform: uppercase;
}
.m-ticker__dot { color: var(--accent); }
@keyframes m-ticker {
  from { transform: translateX(0); }
  to   { transform: translateX(-50%); }
}

/* ── Shared section ── */
.m-section-head {
  text-align: center;
  margin-bottom: 72px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 22px;
}
.m-label {
  font-size: 10px;
  font-weight: 800;
  letter-spacing: 0.2em;
  color: var(--accent);
  padding: 5px 14px;
  border: 1px solid rgba(168,255,62,0.25);
  border-radius: 100px;
  text-transform: uppercase;
}
.m-section-h2 {
  font-family: var(--font-cormorant), serif;
  font-size: clamp(42px, 5.5vw, 70px);
  font-weight: 300;
  line-height: 1.08;
  letter-spacing: -0.015em;
  color: var(--text);
}

/* ── Features ── */
.m-features {
  padding: 120px 48px;
  max-width: 1200px;
  margin: 0 auto;
}
.m-features__grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 2px;
  background: var(--border);
  border: 1px solid var(--border);
  border-radius: 18px;
  overflow: hidden;
}
.m-feat {
  position: relative;
  padding: 52px 48px;
  background: var(--bg);
  overflow: hidden;
  cursor: default;
  transition: background 0.3s;
}
.m-feat:hover { background: var(--surface); }
.m-feat__num {
  position: absolute;
  top: -14px;
  right: 20px;
  font-family: var(--font-cormorant), serif;
  font-size: 130px;
  font-weight: 300;
  color: rgba(239,233,214,0.035);
  line-height: 1;
  pointer-events: none;
  user-select: none;
}
.m-feat__tag {
  display: inline-block;
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.14em;
  color: var(--accent);
  text-transform: uppercase;
  margin-bottom: 18px;
}
.m-feat__title {
  font-family: var(--font-cormorant), serif;
  font-size: 34px;
  font-weight: 400;
  color: var(--text);
  margin-bottom: 16px;
  line-height: 1.12;
}
.m-feat__body {
  font-size: 15px;
  font-weight: 400;
  line-height: 1.72;
  color: var(--muted);
}

/* ── Pricing ── */
.m-pricing {
  padding: 120px 48px;
  max-width: 1200px;
  margin: 0 auto;
}
.m-pricing__grid {
  display: grid;
  grid-template-columns: 1fr 1fr 1fr;
  gap: 16px;
  align-items: stretch;
}
.m-plan {
  position: relative;
  padding: 40px 36px;
  border-radius: 16px;
  border: 1px solid var(--border);
  background: var(--surface);
  display: flex;
  flex-direction: column;
  transition: border-color 0.3s;
}
.m-plan:hover { border-color: var(--border-strong); }
.m-plan--featured {
  border-color: rgba(168,255,62,0.28);
  background: var(--surface-2);
  box-shadow:
    0 0 80px rgba(168,255,62,0.05),
    inset 0 1px 0 rgba(168,255,62,0.08);
}
.m-plan--featured:hover { border-color: rgba(168,255,62,0.48); }
.m-plan__badge {
  position: absolute;
  top: -14px;
  left: 50%;
  transform: translateX(-50%);
  background: var(--accent);
  color: #060E08;
  font-size: 10px;
  font-weight: 800;
  letter-spacing: 0.08em;
  padding: 4px 16px;
  border-radius: 100px;
  white-space: nowrap;
  text-transform: uppercase;
}
.m-plan__tier {
  font-size: 11px;
  font-weight: 800;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--muted);
  margin-bottom: 20px;
}
.m-plan__price {
  font-family: var(--font-cormorant), serif;
  font-size: 62px;
  font-weight: 300;
  color: var(--text);
  line-height: 1;
  margin-bottom: 14px;
  display: flex;
  align-items: flex-start;
  gap: 2px;
}
.m-plan__price sup {
  font-family: var(--font-syne), sans-serif;
  font-size: 19px;
  font-weight: 400;
  margin-top: 14px;
  color: var(--muted);
}
.m-plan__price sub {
  font-family: var(--font-syne), sans-serif;
  font-size: 12px;
  font-weight: 500;
  color: var(--muted);
  align-self: flex-end;
  margin-bottom: 10px;
}
.m-plan__tagline {
  font-size: 14px;
  color: var(--muted);
  line-height: 1.55;
  margin-bottom: 28px;
  padding-bottom: 28px;
  border-bottom: 1px solid var(--border);
}
.m-plan__perks {
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 13px;
  margin-bottom: 36px;
  flex: 1;
}
.m-plan__perks li {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 14px;
  color: var(--text);
  line-height: 1.4;
}
.m-plan__perks li span {
  color: var(--accent);
  font-size: 9px;
  flex-shrink: 0;
}
.m-plan__cta {
  display: block;
  text-align: center;
  padding: 14px;
  border-radius: 8px;
  font-family: var(--font-syne), sans-serif;
  font-size: 14px;
  font-weight: 600;
  text-decoration: none;
  border: 1px solid var(--border-strong);
  color: var(--text);
  transition: all 0.2s;
}
.m-plan__cta:hover {
  background: rgba(255,255,255,0.04);
  border-color: rgba(239,233,214,0.3);
}
.m-plan__cta--featured {
  background: var(--accent);
  color: #060E08;
  border-color: transparent;
}
.m-plan__cta--featured:hover {
  background: var(--accent-hover);
}

/* ── Footer ── */
.m-footer {
  padding: 80px 48px 44px;
  max-width: 1200px;
  margin: 0 auto;
  border-top: 1px solid var(--border);
}
.m-footer__top {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 64px;
  gap: 48px;
}
.m-footer__brand {
  display: flex;
  flex-direction: column;
  gap: 16px;
  max-width: 220px;
}
.m-footer__logo {
  font-weight: 800;
  font-size: 14px;
  letter-spacing: 0.2em;
}
.m-footer__brand p {
  font-size: 14px;
  font-weight: 400;
  line-height: 1.65;
  color: var(--muted);
}
.m-footer__cols {
  display: flex;
  gap: 72px;
}
.m-footer__col {
  display: flex;
  flex-direction: column;
  gap: 13px;
}
.m-footer__col > span {
  font-size: 10px;
  font-weight: 800;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--muted);
  margin-bottom: 5px;
}
.m-footer__col a {
  font-size: 14px;
  color: var(--muted);
  text-decoration: none;
  transition: color 0.2s;
}
.m-footer__col a:hover { color: var(--text); }
.m-footer__bottom {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-top: 32px;
  border-top: 1px solid var(--border);
  font-size: 12px;
  color: var(--muted);
}

/* ── Responsive ── */
@media (max-width: 900px) {
  .m-nav { padding: 16px 24px; }
  .m-nav__links { display: none; }
  .m-hero { padding: 100px 24px 64px; }
  .m-features { padding: 80px 24px; }
  .m-features__grid { grid-template-columns: 1fr; }
  .m-feat { padding: 40px 32px; }
  .m-pricing { padding: 80px 24px; }
  .m-pricing__grid { grid-template-columns: 1fr; max-width: 440px; margin: 0 auto; }
  .m-footer { padding: 60px 24px 36px; }
  .m-footer__top { flex-direction: column; }
  .m-footer__cols { gap: 40px; flex-wrap: wrap; }
}
`

// ─────────────────────────────────────────────
// Page
// ─────────────────────────────────────────────

export default function Page() {
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: STYLES }} />
      <div className="meridian">
        <Nav />
        <Hero />
        <Ticker />
        <Features />
        <Pricing />
        <Footer />
      </div>
    </>
  )
}
