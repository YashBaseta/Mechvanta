import { motion } from 'framer-motion';
import {
  ERP_FLOW_STEPS,
  ERP_STACK_TAGS,
  ERP_USE_CASES,
} from '../data/mechvantaData';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

export default function DigitalErpSection({ onSelectService }) {
  const reducedMotion = usePrefersReducedMotion();

  const handleDiscussErp = (e) => {
    e.preventDefault();
    onSelectService?.('ERP SQL / API data integration');
    document.getElementById('contact')?.scrollIntoView({
      behavior: reducedMotion ? 'auto' : 'smooth',
    });
  };

  return (
    <section className="digital" id="digital">
      <div className="wrap digital-grid">
        <motion.div
          initial={reducedMotion ? { opacity: 1 } : { opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: reducedMotion ? 0 : 0.55 }}
        >
          <div className="eyebrow mono">05 / Industrial digital solutions</div>
          <h2>
            Your ERP has the data.{' '}
            <em style={{ color: '#8da91b', fontStyle: 'normal' }}>
              We make it work for you.
            </em>
          </h2>
          <p>
            Manufacturing businesses often hold years of valuable information inside ERP
            systems, but standard screens and reports may not provide the exact bulk
            export, analysis or workflow they need. MECHVANTA helps turn authorised ERP
            data into useful reports and automation.
          </p>
          <p>
            Where supported and permitted, we connect through read-only SQL access,
            approved APIs, ODBC or vendor-supported integration methods. Python is used
            to extract, clean, combine and analyse data without changing the live ERP
            records.
          </p>

          <div className="tags">
            {ERP_STACK_TAGS.map((tag) => (
              <span key={tag} className="tag">
                {tag}
              </span>
            ))}
          </div>

          <p style={{ marginTop: 26 }}>
            <a className="btn" href="#contact" onClick={handleDiscussErp}>
              Discuss ERP data requirements <span aria-hidden="true">↗</span>
            </a>
          </p>
        </motion.div>

        <motion.div
          className="digital-card"
          initial={reducedMotion ? { opacity: 1 } : { opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: reducedMotion ? 0 : 0.55, delay: reducedMotion ? 0 : 0.08 }}
        >
          <div className="mono" style={{ color: '#b5baae' }}>
            DATA ACCESS → AUTOMATION → INSIGHT
          </div>

          <div className="big">
            From locked-in records
            <br />
            to useful decisions.
          </div>

          <div className="digital-flow">
            {ERP_FLOW_STEPS.map((step, idx) => (
              <motion.div
                key={step.num}
                className="digital-flow-step"
                initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  duration: reducedMotion ? 0 : 0.35,
                  delay: reducedMotion ? 0 : 0.12 + idx * 0.08,
                }}
              >
                <b>{step.num}</b>
                {step.title}
                <br />
                {step.sub}
              </motion.div>
            ))}
          </div>

          <div className="tags">
            {ERP_USE_CASES.map((item) => (
              <span key={item} className="tag">
                {item}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
