import { useRef } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { WORKFLOW_STEPS } from '../data/mechvantaData';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import { ScrollSectionHeader } from './ScrollPrimitives';

export default function WorkflowSection() {
  const workflowRef = useRef(null);
  const reducedMotion = usePrefersReducedMotion();

  const { scrollYProgress } = useScroll({
    target: workflowRef,
    offset: ['start 80%', 'end 55%'],
  });

  const smoothTrace = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 26,
    restDelta: 0.001,
  });

  return (
    <section ref={workflowRef} id="process" className="section-band section-band--void bg-blueprint-grid">
      <div className="container">
        <ScrollSectionHeader
          eyebrow="HOW WE WORK"
          title={
            <>
              From your problem
              <br />
              to a defined solution.
            </>
          }
          copy="You do not need to know which technology, CAD tool, or process is required. Explain the engineering challenge and we will help define the practical steps."
        />

        <div className="workflow-timeline-wrap">
          <div className="workflow-progress-rail" aria-hidden="true">
            <motion.div
              className="workflow-progress-fill"
              style={reducedMotion ? { scaleX: 1 } : { scaleX: smoothTrace }}
            />
          </div>

          <div className="workflow-grid">
            {WORKFLOW_STEPS.map((item, idx) => (
              <motion.article
                key={item.step}
                className="workflow-step-card"
                initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 24, scale: 0.98 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: reducedMotion ? 0 : 0.48,
                  delay: reducedMotion ? 0 : idx * 0.1,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <div className="workflow-step-top">
                  <span className="workflow-step-num">STEP {item.step}</span>
                  <span className="workflow-step-phase">{item.phase}</span>
                </div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
                <div className="workflow-artifact">OUTPUT // {item.artifact}</div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
