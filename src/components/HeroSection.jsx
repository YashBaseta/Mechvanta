import { Component, Suspense, lazy, useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown, ArrowUpRight, Box, Layers, RotateCcw } from 'lucide-react';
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

function BlueprintFallback({ explosion = 0.25, mode = 'hybrid' }) {
  const shift = explosion * 28;
  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        minHeight: '360px',
        display: 'grid',
        placeItems: 'center',
        padding: '24px',
      }}
    >
      <svg
        viewBox="0 0 420 280"
        width="100%"
        height="280"
        role="img"
        aria-label="Technical blueprint schematic of mechanical gear assembly"
      >
        <defs>
          <pattern id="hero-fallback-grid" width="24" height="24" patternUnits="userSpaceOnUse">
            <path d="M 24 0 L 0 0 0 24" fill="none" stroke="rgba(0,87,255,0.1)" strokeWidth="0.7" />
          </pattern>
        </defs>
        <rect width="420" height="280" fill="url(#hero-fallback-grid)" rx="8" />
        <line x1="40" y1="140" x2="380" y2="140" stroke="#0057FF" strokeDasharray="6 5" strokeOpacity="0.45" />

        {/* Rear Housing */}
        <g transform={`translate(${-shift}, 0)`}>
          <rect
            x="92"
            y="72"
            width="38"
            height="136"
            rx="4"
            fill={mode === 'wireframe' ? 'none' : 'rgba(108,124,147,0.28)'}
            stroke="#0057FF"
            strokeWidth="1.6"
          />
          <circle cx="111" cy="92" r="5" fill="#E6391A" />
          <circle cx="111" cy="188" r="5" fill="#E6391A" />
        </g>

        {/* Gear Train */}
        <g>
          <circle
            cx="210"
            cy="140"
            r="62"
            fill={mode === 'wireframe' ? 'none' : 'rgba(154,168,189,0.25)'}
            stroke="#0057FF"
            strokeWidth="1.8"
            strokeDasharray="8 5"
          />
          <circle cx="210" cy="140" r="24" fill="none" stroke="#0B1320" strokeWidth="1.8" />
          <circle cx="210" cy="100" r="16" fill="none" stroke="#0057FF" strokeWidth="1.4" />
          <circle cx="176" cy="160" r="16" fill="none" stroke="#0057FF" strokeWidth="1.4" />
          <circle cx="244" cy="160" r="16" fill="none" stroke="#0057FF" strokeWidth="1.4" />
        </g>

        {/* Front Retainer */}
        <g transform={`translate(${shift}, 0)`}>
          <rect
            x="294"
            y="88"
            width="24"
            height="104"
            rx="3"
            fill={mode === 'wireframe' ? 'none' : 'rgba(108,124,147,0.25)'}
            stroke="#1E3A8A"
            strokeWidth="1.6"
          />
        </g>

        <text x="20" y="262" fill="#475569" fontFamily="JetBrains Mono, monospace" fontSize="10">
          CAD SCHEMATIC VIEW · VECTOR FALLBACK ACTIVE
        </text>
      </svg>
    </div>
  );
}

export default function HeroSection() {
  const [renderMode, setRenderMode] = useState('hybrid');
  const [explosion, setExplosion] = useState(0.28);
  const [webglUnsupported, setWebglUnsupported] = useState(false);
  const [scrollRatio, setScrollRatio] = useState(0);
  const heroRef = useRef(null);
  const reducedMotion = usePrefersReducedMotion();

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const copyY = useTransform(scrollYProgress, [0, 1], [0, -34]);
  const copyOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.45]);
  const stageY = useTransform(scrollYProgress, [0, 1], [0, 32]);
  const stageScale = useTransform(scrollYProgress, [0, 1], [1, 0.96]);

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

  return (
    <section ref={heroRef} id="home" className="hero-section bg-blueprint-grid">
      <div className="hero-radial-glow" aria-hidden="true" />

      <div className="container hero-grid">
        <motion.div
          className="hero-copy"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          style={reducedMotion ? undefined : { y: copyY, opacity: copyOpacity }}
        >
          <motion.div variants={itemVariants} className="hero-status-bar">
            <span className="hero-status-dot" aria-hidden="true" />
            <span>INDEPENDENT ENGINEERING PARTNER · AHMEDABAD, INDIA</span>
          </motion.div>

          <motion.h1 variants={itemVariants} className="hero-title">
            When OEM support stops,{' '}
            <span className="hero-title-accent">engineering continues.</span>
          </motion.h1>

          <motion.p variants={itemVariants} className="hero-subtitle">
            Machines, designs, and production lines should not stall when original equipment
            support is unavailable. MECHVANTA moves engineering teams forward through reverse
            engineering, 3D CAD modelling, machine design, and custom CAD software automation.
          </motion.p>

          <motion.div variants={itemVariants} className="hero-cta-row">
            <a className="btn btn--primary" href="#contact">
              Tell Us Your Challenge
              <ArrowUpRight size={17} aria-hidden="true" />
            </a>
            <a className="btn btn--ghost" href="#services">
              Explore Engineering Services
              <ArrowDown size={16} aria-hidden="true" />
            </a>
          </motion.div>

          <motion.div variants={itemVariants} className="hero-capability-strip">
            <div className="hero-cap-item">
              <span>01 / CONTINUITY</span>
              <strong>OEM-Independent Support</strong>
            </div>
            <div className="hero-cap-item">
              <span>02 / GEOMETRY</span>
              <strong>Reverse &amp; 3D CAD Design</strong>
            </div>
            <div className="hero-cap-item">
              <span>03 / SOFTWARE</span>
              <strong>Custom CAD Automation</strong>
            </div>
          </motion.div>
        </motion.div>

        <motion.div
          className="hero-stage"
          initial={reducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          style={reducedMotion ? undefined : { y: stageY, scale: stageScale }}
          transition={{ duration: reducedMotion ? 0 : 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="hero-stage-header">
            <span className="hero-stage-title">
              <Box size={14} color="#0057FF" aria-hidden="true" />
              <span>PLANETARY ASSEMBLY // INTERACTIVE 3D CAD VIEWPORT</span>
            </span>
            <span>DRAG TO ORBIT</span>
          </div>

          <div className="hero-stage-canvas-wrap">
            {webglUnsupported ? (
              <BlueprintFallback explosion={explosion} mode={renderMode} />
            ) : (
              <WebGLErrorBoundary
                fallback={<BlueprintFallback explosion={explosion} mode={renderMode} />}
              >
                <Suspense
                  fallback={<BlueprintFallback explosion={explosion} mode={renderMode} />}
                >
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

          <div className="hero-stage-hud">
            <div className="hud-toggle-group" role="group" aria-label="CAD display mode">
              {[
                { id: 'wireframe', label: 'WIREFRAME' },
                { id: 'hybrid', label: 'CAD HYBRID' },
                { id: 'solid', label: 'SOLID' },
              ].map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setRenderMode(item.id)}
                  className={`hud-toggle-btn ${
                    renderMode === item.id ? 'hud-toggle-btn--active' : ''
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            <div className="hud-slider-wrap">
              <Layers size={14} color="#0057FF" aria-hidden="true" />
              <label htmlFor="explosion-range">EXPLODE</label>
              <input
                id="explosion-range"
                type="range"
                min="0"
                max="1"
                step="0.01"
                value={explosion}
                onChange={(e) => setExplosion(parseFloat(e.target.value))}
                className="hud-slider"
              />
              <span>{Math.round(explosion * 100)}%</span>
              <button
                type="button"
                aria-label="Reset exploded view"
                title="Reset assembly view"
                onClick={() => {
                  setExplosion(0);
                  setRenderMode('hybrid');
                }}
                style={{
                  background: '#ffffff',
                  border: '1px solid #c3d0e0',
                  borderRadius: '3px',
                  color: '#3e4c5e',
                  padding: '4px 6px',
                  cursor: 'pointer',
                  display: 'inline-flex',
                  alignItems: 'center',
                }}
              >
                <RotateCcw size={12} />
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
