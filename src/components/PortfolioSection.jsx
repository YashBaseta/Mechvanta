import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Eye, Info, X } from 'lucide-react';
import { PORTFOLIO_DEMOS } from '../data/mechvantaData';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import { ScrollSectionHeader } from './ScrollPrimitives';

function DemoSchematic({ visualMode, reducedMotion }) {
  if (visualMode === 'gearbox') {
    return (
      <svg viewBox="0 0 300 140" width="100%" height="140" aria-hidden="true">
        <rect x="28" y="24" width="244" height="92" rx="6" fill="#FFFFFF" stroke="#CBD5E1" strokeDasharray="4 4" />
        <line x1="36" y1="70" x2="264" y2="70" stroke="#0057FF" strokeOpacity="0.45" strokeDasharray="5 4" />
        <motion.g
          style={{ originX: '112px', originY: '70px' }}
          animate={reducedMotion ? {} : { rotate: 360 }}
          transition={{ duration: 12, repeat: Infinity, ease: 'linear' }}
        >
          <circle cx="112" cy="70" r="30" fill="rgba(0,87,255,0.1)" stroke="#0057FF" strokeWidth="1.5" strokeDasharray="8 4" />
          <circle cx="112" cy="70" r="10" fill="#FFFFFF" stroke="#0B1320" strokeWidth="1.4" />
        </motion.g>
        <motion.g
          style={{ originX: '170px', originY: '70px' }}
          animate={reducedMotion ? {} : { rotate: -360 }}
          transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
        >
          <circle cx="170" cy="70" r="20" fill="rgba(230,57,26,0.1)" stroke="#E6391A" strokeWidth="1.5" strokeDasharray="6 3" />
          <circle cx="170" cy="70" r="7" fill="#FFFFFF" stroke="#0B1320" strokeWidth="1.3" />
        </motion.g>
        <rect x="212" y="42" width="42" height="56" rx="3" fill="#EDF2F8" stroke="#475569" strokeWidth="1.4" />
      </svg>
    );
  }

  if (visualMode === 'inspector') {
    return (
      <svg viewBox="0 0 300 140" width="100%" height="140" aria-hidden="true">
        <rect x="26" y="24" width="110" height="92" rx="5" fill="#FFFFFF" stroke="#0057FF" strokeWidth="1.4" />
        <polygon points="81,40 116,58 116,96 46,96 46,58" fill="rgba(0,87,255,0.12)" stroke="#0057FF" strokeWidth="1.4" />
        <circle cx="81" cy="76" r="9" fill="#FFFFFF" stroke="#E6391A" strokeWidth="1.4" />
        <path d="M142 70 H168" stroke="#0057FF" strokeWidth="1.5" />
        <rect x="172" y="24" width="102" height="92" rx="5" fill="#FFFFFF" stroke="#C3D0E0" />
        <text x="184" y="46" fill="#0057FF" fontSize="8" fontWeight="700" fontFamily="JetBrains Mono">STEP DIGEST</text>
        <rect x="184" y="56" width="76" height="8" rx="2" fill="#E2E8F0" />
        <rect x="184" y="72" width="60" height="8" rx="2" fill="#0057FF" fillOpacity="0.65" />
        <rect x="184" y="88" width="68" height="8" rx="2" fill="#059669" fillOpacity="0.7" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 300 140" width="100%" height="140" aria-hidden="true">
      <line x1="32" y1="88" x2="268" y2="88" stroke="#475569" strokeWidth="2.5" />
      {[56, 108, 160, 212, 248].map((cx) => (
        <motion.circle
          key={cx}
          cx={cx}
          cy="94"
          r="9"
          fill="#FFFFFF"
          stroke="#0057FF"
          strokeWidth="1.5"
          animate={reducedMotion ? {} : { rotate: 360 }}
          transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}
        />
      ))}
      <motion.rect
        x="72"
        y="52"
        width="38"
        height="30"
        rx="3"
        fill="rgba(230,57,26,0.16)"
        stroke="#E6391A"
        strokeWidth="1.5"
        animate={reducedMotion ? {} : { x: [0, 96, 0] }}
        transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}
      />
    </svg>
  );
}

export default function PortfolioSection() {
  const [selectedDemo, setSelectedDemo] = useState(null);
  const reducedMotion = usePrefersReducedMotion();

  return (
    <section id="portfolio" className="section-band section-band--obsidian">
      <div className="container">
        <ScrollSectionHeader
          eyebrow="ENGINEERING PORTFOLIO & CAPABILITY DEMOS"
          title={
            <>
              Illustrative workflow
              <br />
              demonstrations.
            </>
          }
          copy="Preview how MECHVANTA structures reverse engineering, CAD automation, and mechanical assembly deliverables."
        />

        <motion.div
          className="portfolio-disclaimer"
          initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: reducedMotion ? 0 : 0.4 }}
        >
          <Info size={16} color="#0057FF" style={{ flexShrink: 0 }} aria-hidden="true" />
          <span>
            <strong>Transparency Notice:</strong> The concepts below are illustrative
            demonstration workflows showing MECHVANTA capabilities and are not presented
            as completed customer projects.
          </span>
        </motion.div>

        <div className="portfolio-grid">
          {PORTFOLIO_DEMOS.map((demo, idx) => (
            <motion.article
              key={demo.id}
              className="portfolio-card"
              initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: reducedMotion ? 0 : 0.45,
                delay: reducedMotion ? 0 : idx * 0.07,
              }}
            >
              <div className="portfolio-preview">
                <span className="portfolio-badge">{demo.badge}</span>
                <DemoSchematic visualMode={demo.visualMode} reducedMotion={reducedMotion} />
              </div>

              <div className="portfolio-body">
                <span className="portfolio-category">{demo.category}</span>
                <h3>{demo.title}</h3>
                <p>{demo.summary}</p>

                <div className="portfolio-tags">
                  {demo.workflowTags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>

                <button
                  type="button"
                  className="service-action-btn"
                  style={{ marginTop: 10 }}
                  onClick={() => setSelectedDemo(demo)}
                >
                  <span>Inspect Demonstration Scope</span>
                  <Eye size={15} aria-hidden="true" />
                </button>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selectedDemo && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={selectedDemo.title}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedDemo(null)}
            style={{
              position: 'fixed',
              inset: 0,
              zIndex: 80,
              background: 'rgba(11, 19, 32, 0.48)',
              backdropFilter: 'blur(6px)',
              display: 'grid',
              placeItems: 'center',
              padding: 20,
            }}
          >
            <motion.div
              initial={reducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={reducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96 }}
              onClick={(e) => e.stopPropagation()}
              style={{
                width: 'min(620px, 100%)',
                background: '#FFFFFF',
                border: '1px solid #C3D0E0',
                borderRadius: 12,
                padding: 28,
                boxShadow: '0 28px 70px rgba(15, 23, 42, 0.2)',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: 12,
                  marginBottom: 16,
                }}
              >
                <span className="portfolio-badge" style={{ position: 'static' }}>
                  {selectedDemo.badge}
                </span>
                <button
                  type="button"
                  aria-label="Close demonstration dialog"
                  onClick={() => setSelectedDemo(null)}
                  style={{
                    background: '#F6F8FB',
                    border: '1px solid #C3D0E0',
                    color: '#0B1320',
                    borderRadius: 4,
                    width: 34,
                    height: 34,
                    display: 'grid',
                    placeItems: 'center',
                    cursor: 'pointer',
                  }}
                >
                  <X size={17} />
                </button>
              </div>

              <span className="portfolio-category">{selectedDemo.category}</span>
              <h3 style={{ fontSize: '1.45rem', margin: '6px 0 12px' }}>
                {selectedDemo.title}
              </h3>
              <p style={{ color: '#3E4C5E', fontSize: '0.94rem', lineHeight: 1.7 }}>
                {selectedDemo.summary}
              </p>

              <div
                style={{
                  marginTop: 18,
                  padding: 14,
                  borderRadius: 6,
                  background: '#F6F8FB',
                  border: '1px solid #DCE4EF',
                }}
              >
                <div
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.68rem',
                    color: '#0057FF',
                    fontWeight: 600,
                    marginBottom: 4,
                  }}
                >
                  ILLUSTRATIVE DELIVERABLE FORMAT
                </div>
                <div style={{ fontSize: '0.9rem', color: '#0B1320' }}>
                  {selectedDemo.deliverablePreview}
                </div>
              </div>

              <div style={{ marginTop: 22, display: 'flex', gap: 12, flexWrap: 'wrap' }}>
                <a
                  href="#contact"
                  className="btn btn--primary"
                  onClick={() => setSelectedDemo(null)}
                >
                  Discuss Similar Requirement
                </a>
                <button
                  type="button"
                  className="btn btn--ghost"
                  onClick={() => setSelectedDemo(null)}
                >
                  Close Preview
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
