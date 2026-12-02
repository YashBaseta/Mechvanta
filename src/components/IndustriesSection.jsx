import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Factory } from 'lucide-react';
import { INDUSTRIES } from '../data/mechvantaData';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import { ScrollSectionHeader } from './ScrollPrimitives';

export default function IndustriesSection() {
  const [selectedId, setSelectedId] = useState(INDUSTRIES[0].id);
  const reducedMotion = usePrefersReducedMotion();

  const activeIndustry = INDUSTRIES.find((i) => i.id === selectedId) || INDUSTRIES[0];

  return (
    <section id="industries" className="section-band section-band--paper bg-paper-grid">
      <div className="container">
        <ScrollSectionHeader
          eyebrow="INDUSTRIES & APPLICATIONS"
          eyebrowDark
          title={
            <>
              Built around real
              <br />
              industrial workflows.
            </>
          }
          copy="We welcome enquiries from OEMs, manufacturers, maintenance teams, and engineering departments that need additional mechanical design or CAD automation capability."
        />

        <div className="industries-layout">
          <div className="industries-chip-grid" role="tablist" aria-label="Industries served">
            {INDUSTRIES.map((industry, idx) => {
              const isActive = industry.id === selectedId;
              return (
                <motion.button
                  key={industry.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`industry-chip ${isActive ? 'industry-chip--active' : ''}`}
                  onClick={() => setSelectedId(industry.id)}
                  initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: reducedMotion ? 0 : 0.36,
                    delay: reducedMotion ? 0 : idx * 0.045,
                  }}
                >
                  <small>{industry.tag}</small>
                  <strong>{industry.name}</strong>
                </motion.button>
              );
            })}
          </div>

          <motion.div
            initial={reducedMotion ? { opacity: 1 } : { opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: reducedMotion ? 0 : 0.5 }}
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={activeIndustry.id}
                className="industry-detail-panel"
                role="tabpanel"
                initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -10 }}
                transition={{ duration: reducedMotion ? 0 : 0.2 }}
              >
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: 12,
                  }}
                >
                  <span className="eyebrow eyebrow--dark">{activeIndustry.tag} // SECTOR FOCUS</span>
                  <Factory size={18} color="#0057FF" aria-hidden="true" />
                </div>

                <h3>{activeIndustry.name}</h3>
                <p>{activeIndustry.focus}</p>

                <div>
                  <div
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.68rem',
                      letterSpacing: '0.12em',
                      color: '#4b5a6e',
                      marginBottom: 10,
                    }}
                  >
                    RELEVANT MECHVANTA CAPABILITIES
                  </div>
                  <div className="industry-service-tags">
                    {activeIndustry.applicableServices.map((svc) => (
                      <span key={svc} className="industry-service-tag">
                        {svc}
                      </span>
                    ))}
                  </div>
                </div>

                <div style={{ paddingTop: 6 }}>
                  <a className="btn btn--dark-outline" href="#contact">
                    Discuss a {activeIndustry.name} requirement
                    <ArrowUpRight size={15} aria-hidden="true" />
                  </a>
                </div>
              </motion.div>
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
