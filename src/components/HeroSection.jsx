import { Component, Suspense, lazy, useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { TICKER_ITEMS } from '../data/mechvantaData';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

const GearboxCanvas = lazy(() => import('./GearboxCanvas'));

class WebGLErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

function IsometricStudySvg({ reducedMotion }) {
  return (
    <motion.svg
      viewBox="0 0 650 470"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{ width: '100%', maxHeight: 330 }}
      animate={reducedMotion ? undefined : { y: [0, -8, 0] }}
      transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
      role="img"
      aria-label="Isometric mechanical system blueprint study"
    >
      <g stroke="#D5F34A" strokeWidth="1.5" opacity="0.86">
        <path d="M80 335L250 238L510 282L340 383L80 335Z" />
        <path d="M250 238V125L510 169V282M340 383V270L80 222V335" />
        <path d="M80 222L250 125L510 169" />
        <path d="M130 305V257L204 215V263L130 305Z" />
        <path d="M225 250V201L296 160V209L225 250Z" />
        <path d="M320 268V218L391 177V227L320 268Z" />
        <path d="M414 285V236L485 195V244L414 285Z" />
        <path
          d="M155 243L155 171L225 131L225 201M249 201L249 128M343 219L343 145L413 105L413 177"
          opacity="0.65"
        />
        <path d="M80 222L80 170L250 73L510 118L510 169" opacity="0.3" />
        <path d="M250 73V125M510 118V169" opacity="0.3" />
        <circle cx="185" cy="330" r="22" />
        <circle cx="185" cy="330" r="8" />
        <circle cx="435" cy="300" r="22" />
        <circle cx="435" cy="300" r="8" />
      </g>
      <g stroke="#FFFFFF" strokeWidth="1" opacity="0.3">
        <path d="M45 400H570M85 420H525M55 80L540 80" />
        <path d="M105 60V430M540 60V430" strokeDasharray="4 8" />
      </g>
      <g fill="#D5F34A" fontFamily="DM Mono, monospace" fontSize="11">
        <text x="90" y="55">ASSEMBLY LOGIC</text>
        <text x="435" y="430">3D / CAD</text>
        <text x="470" y="95">01—04</text>
      </g>
    </motion.svg>
  );
}

export default function HeroSection() {
  const [viewMode, setViewMode] = useState('3d'); // '3d' | 'schematic'
  const [renderMode, setRenderMode] = useState('wireframe');
  const [explosion, setExplosion] = useState(0.24);
  const [webglUnsupported, setWebglUnsupported] = useState(false);
  const [scrollRatio, setScrollRatio] = useState(0);
  const heroRef = useRef(null);
  const reducedMotion = usePrefersReducedMotion();

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const copyY = useTransform(scrollYProgress, [0, 1], [0, -28]);
  const stageY = useTransform(scrollYProgress, [0, 1], [0, 26]);

  useEffect(() => {
    const unsubscribe = scrollYProgress.on('change', (val) => {
      setScrollRatio(val);
    });
    return () => unsubscribe();
  }, [scrollYProgress]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: reducedMotion ? 0 : 0.08 },
    },
  };

  const itemVariants = {
    hidden: reducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: reducedMotion ? 0 : 0.55, ease: [0.22, 1, 0.36, 1] },
    },
  };

  const repeatedTicker = [...TICKER_ITEMS, ...TICKER_ITEMS];

  return (
    <>
      <section ref={heroRef} className="hero">
        <div className="wrap hero-grid">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            style={reducedMotion ? undefined : { y: copyY }}
          >
            <motion.div variants={itemVariants} className="eyebrow mono">
              Engineering support for industry
            </motion.div>

            <motion.h1 variants={itemVariants}>
              When support stops. <em>We step in.</em>
            </motion.h1>

            <motion.p variants={itemVariants} className="hero-copy">
              Machines, components and engineering work should not become a dead end when
              OEM support is unavailable. MECHVANTA helps manufacturers move forward with
              practical engineering support, CAD automation and measurement-based reverse
              engineering.
            </motion.p>

            <motion.div variants={itemVariants} className="hero-actions">
              <a className="btn" href="#services">
                EXPLORE OUR CAPABILITIES <span aria-hidden="true">↗</span>
              </a>
              <a className="btn secondary" href="#contact">
                TELL US YOUR CHALLENGE <span aria-hidden="true">↗</span>
              </a>
            </motion.div>

            <motion.div variants={itemVariants} className="hero-note">
              PRACTICAL ENGINEERING · CLEAR SCOPE · CUSTOMER-LED DELIVERY
            </motion.div>
          </motion.div>

          <motion.div
            className="hero-art"
            initial={reducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            style={reducedMotion ? undefined : { y: stageY }}
            transition={{ duration: reducedMotion ? 0 : 0.65, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="hero-art-top">
              <div className="art-label mono">MECHANICAL SYSTEM / STUDY 001</div>
              <div className="art-index mono">MV—001 / ENGINEERING</div>
            </div>

            <div className="hero-art-stage">
              {viewMode === 'schematic' || webglUnsupported ? (
                <IsometricStudySvg reducedMotion={reducedMotion} />
              ) : (
                <WebGLErrorBoundary
                  fallback={<IsometricStudySvg reducedMotion={reducedMotion} />}
                >
                  <Suspense fallback={<IsometricStudySvg reducedMotion={reducedMotion} />}>
                    <GearboxCanvas
                      renderMode={renderMode}
                      explosion={explosion}
                      scrollRatio={scrollRatio}
                      reducedMotion={reducedMotion}
                      onWebGLError={() => setWebglUnsupported(true)}
                    />
                  </Suspense>
                </WebGLErrorBoundary>
              )}
            </div>

            <div className="hero-art-controls">
              <div className="hero-hud-group" role="group" aria-label="Hero study view mode">
                <button
                  type="button"
                  className={`hero-hud-btn ${viewMode === '3d' ? 'hero-hud-btn--active' : ''}`}
                  onClick={() => setViewMode('3d')}
                >
                  3D CAD
                </button>
                <button
                  type="button"
                  className={`hero-hud-btn ${viewMode === 'schematic' ? 'hero-hud-btn--active' : ''}`}
                  onClick={() => setViewMode('schematic')}
                >
                  STUDY SVG
                </button>
              </div>

              {viewMode === '3d' && !webglUnsupported && (
                <>
                  <div className="hero-hud-group" role="group" aria-label="3D render style">
                    {['wireframe', 'hybrid', 'solid'].map((m) => (
                      <button
                        key={m}
                        type="button"
                        className={`hero-hud-btn ${renderMode === m ? 'hero-hud-btn--active' : ''}`}
                        onClick={() => setRenderMode(m)}
                      >
                        {m.toUpperCase()}
                      </button>
                    ))}
                  </div>

                  <div className="hero-hud-slider">
                    <label htmlFor="hero-explode">EXPLODE</label>
                    <input
                      id="hero-explode"
                      type="range"
                      min="0"
                      max="1"
                      step="0.01"
                      value={explosion}
                      onChange={(e) => setExplosion(parseFloat(e.target.value))}
                    />
                  </div>
                </>
              )}
            </div>
          </motion.div>
        </div>
      </section>

      <div className="ticker" aria-label="Core capabilities ticker">
        <div className="ticker-track">
          {repeatedTicker.map((item, idx) => (
            <span
              key={`${item}-${idx}`}
              style={{ display: 'inline-flex', alignItems: 'center', gap: 36 }}
            >
              <span>{item}</span>
              <b aria-hidden="true">✳</b>
            </span>
          ))}
        </div>
      </div>
    </>
  );
}
