import { useRef } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { APPROACH_STEPS } from '../data/mechvantaData';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

export default function WorkflowSection() {
  const approachRef = useRef(null);
  const reducedMotion = usePrefersReducedMotion();

  const { scrollYProgress } = useScroll({
    target: approachRef,
    offset: ['start 80%', 'end 55%'],
  });

  const smoothTrace = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 26,
    restDelta: 0.001,
  });

  return (
    <section ref={approachRef} className="approach" id="method">
      <div className="wrap">
        <motion.div
          className="section-head"
          initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: reducedMotion ? 0 : 0.55 }}
        >
          <div>
            <div className="eyebrow mono">06 / How we work</div>
            <h2>Clear steps. No guesswork.</h2>
          </div>
          <p>
            We keep the process collaborative and transparent, so you know what
            information is needed, what will be delivered and what sits outside the
            agreed scope.
          </p>
        </motion.div>

        <div className="approach-trace-rail" aria-hidden="true">
          <motion.div
            className="approach-trace-fill"
            style={reducedMotion ? { scaleX: 1 } : { scaleX: smoothTrace }}
          />
        </div>

        <div className="approach-grid">
          {APPROACH_STEPS.map((item, idx) => (
            <motion.div
              key={item.code}
              className="approach-item"
              initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: reducedMotion ? 0 : 0.45,
                delay: reducedMotion ? 0 : idx * 0.09,
              }}
            >
              <b>{item.code}</b>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
