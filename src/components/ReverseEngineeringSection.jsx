import { motion } from 'framer-motion';
import { REVERSE_STEPS } from '../data/mechvantaData';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

export default function ReverseEngineeringSection() {
  const reducedMotion = usePrefersReducedMotion();

  return (
    <section className="detail">
      <div className="wrap detail-grid">
        <motion.div
          initial={reducedMotion ? { opacity: 1 } : { opacity: 0, x: -22 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: reducedMotion ? 0 : 0.55 }}
        >
          <div className="eyebrow mono">03 / From component to drawing</div>
          <h2>
            A physical part.
            <br />
            A clear digital definition.
          </h2>
          <p>
            No original CAD file? No usable drawing? We can assess a physical sample and
            available reference information, take suitable measurements and develop a CAD
            model and drawing package for your review.
          </p>
          <p>
            Measurement capability and achievable accuracy depend on the component,
            geometry, tools, access and tolerances required. Critical dimensions may need
            specialist inspection or an external metrology partner.
          </p>

          <div className="steps">
            {REVERSE_STEPS.map((item, idx) => (
              <motion.div
                key={item.step}
                className="step"
                initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: reducedMotion ? 0 : 0.35,
                  delay: reducedMotion ? 0 : idx * 0.07,
                }}
              >
                <b>{item.step}</b>
                <div>
                  <strong>{item.title}</strong>
                  <span>{item.description}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <motion.div
          className="diagram"
          initial={reducedMotion ? { opacity: 1 } : { opacity: 0, x: 22 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: reducedMotion ? 0 : 0.55 }}
        >
          <div className="mono">REVERSE ENGINEERING / WORKFLOW</div>

          <div className="part-graphic">
            <svg viewBox="0 0 520 330" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Physical sample measured into 3D CAD model">
              <g stroke="#30372A" strokeWidth="2">
                <path d="M65 118H174V210H65V118Z" fill="#c6c9b8" />
                <path d="M88 118V92H151V118M88 210V236H151V210" />
                <path d="M174 118L201 102V194L174 210" />
                <path d="M65 118L92 102H201" opacity="0.6" />

                {/* Measurement sweep beam on physical sample */}
                {!reducedMotion && (
                  <motion.line
                    x1="60"
                    x2="204"
                    stroke="#E64E36"
                    strokeWidth="2"
                    animate={{ y1: [96, 232, 96], y2: [96, 232, 96] }}
                    transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
                  />
                )}

                <path d="M225 164H290" stroke="#94A72E" strokeDasharray="5 6" />
                <path d="M280 154L292 164L280 174" stroke="#94A72E" />

                <motion.path
                  d="M328 113L387 79L450 113V207L387 241L328 207V113Z"
                  stroke="#8DA91B"
                  initial={reducedMotion ? { pathLength: 1 } : { pathLength: 0 }}
                  whileInView={{ pathLength: 1 }}
                  viewport={{ once: true, amount: 0.35 }}
                  transition={{ duration: reducedMotion ? 0 : 1.0, ease: 'easeOut' }}
                />
                <motion.path
                  d="M328 113L387 148L450 113M387 148V241M358 130L417 96M358 190L417 224"
                  stroke="#8DA91B"
                  initial={reducedMotion ? { pathLength: 1 } : { pathLength: 0 }}
                  whileInView={{ pathLength: 1 }}
                  viewport={{ once: true, amount: 0.35 }}
                  transition={{ duration: reducedMotion ? 0 : 1.0, delay: 0.2, ease: 'easeOut' }}
                />
                <path
                  d="M387 79V48M450 113L478 97M328 207L299 224"
                  strokeDasharray="4 5"
                  opacity="0.5"
                />
              </g>
              <g fill="#59604E" fontFamily="DM Mono, monospace" fontSize="10">
                <text x="67" y="270">PHYSICAL SAMPLE</text>
                <text x="335" y="270">3D CAD MODEL</text>
                <text x="229" y="145">MEASURE</text>
              </g>
              <g stroke="#8DA91B" strokeWidth="1">
                <path d="M65 87H174M65 82V92M174 82V92M315 72H462M315 67V77M462 67V77" />
              </g>
            </svg>
          </div>

          <div className="diagram-caption mono">
            <span>MEASURE / MODEL / DRAW</span>
            <span>PROCESS 01—04</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
