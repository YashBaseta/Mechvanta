import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CAD_AUTOMATION_AREAS, CAD_PLATFORMS } from '../data/mechvantaData';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

export default function CadAutomationSection() {
  const [selectedArea, setSelectedArea] = useState(CAD_AUTOMATION_AREAS[0]);
  const reducedMotion = usePrefersReducedMotion();

  return (
    <section className="capability" id="cad">
      <div className="wrap cap-grid">
        <motion.div
          initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: reducedMotion ? 0 : 0.55 }}
        >
          <div className="eyebrow mono">04 / CAD automation</div>
          <h2>Make your CAD workflow work harder.</h2>
          <p>
            Many engineering teams repeat the same checks, searches and data-handling
            tasks across projects. MECHVANTA aims to develop custom automation around
            those real workflows—not simply duplicate standard commands already available
            in CAD software.
          </p>
          <p>
            We begin by understanding the task, software version, data formats and
            expected output. The automation approach is then scoped with the customer
            before development.
          </p>

          <div className="tags">
            {CAD_PLATFORMS.map((platform) => (
              <span key={platform} className="tag">
                {platform}
              </span>
            ))}
          </div>
        </motion.div>

        <motion.div
          className="cap-card"
          initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: reducedMotion ? 0 : 0.55, delay: reducedMotion ? 0 : 0.08 }}
        >
          <div className="mono" style={{ color: '#6b7065' }}>
            POTENTIAL AUTOMATION AREAS / SUBJECT TO SCOPE
          </div>

          <div className="big">
            Less repeat.
            <br />
            More insight.
          </div>

          <div className="tags" style={{ marginTop: 0 }} role="tablist" aria-label="CAD automation areas">
            {CAD_AUTOMATION_AREAS.map((area) => {
              const isActive = area.label === selectedArea.label;
              return (
                <button
                  key={area.label}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`tag tag--btn ${isActive ? 'tag--active' : ''}`}
                  onClick={() => setSelectedArea(area)}
                >
                  {area.label}
                </button>
              );
            })}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={selectedArea.label}
              className="cap-detail-box"
              role="tabpanel"
              initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
              transition={{ duration: reducedMotion ? 0 : 0.18 }}
            >
              <strong>{selectedArea.label}:</strong> {selectedArea.detail}
            </motion.div>
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
