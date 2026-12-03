import { motion } from 'framer-motion';
import { ArrowLeftRight, Clock, LayoutGrid, Target } from 'lucide-react';
import {
  ERP_FLOW_STEPS,
  ERP_STACK_TAGS,
  ERP_TOOLS,
} from '../data/mechvantaData';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

const TOOL_ICONS = {
  grid: LayoutGrid,
  swap: ArrowLeftRight,
  clock: Clock,
  target: Target,
};

export default function DigitalErpSection({ onSelectService }) {
  const reducedMotion = usePrefersReducedMotion();

  const scrollToContact = (serviceValue) => {
    onSelectService?.(serviceValue);
    document.getElementById('contact')?.scrollIntoView({
      behavior: reducedMotion ? 'auto' : 'smooth',
    });
  };

  return (
    <section className="digital" id="digital">
      <div className="wrap">
        <div className="digital-compact-grid">
          {/* Left Column: ERP Integration Overview + Dark Pipeline Strip */}
          <motion.div
            className="digital-left-col"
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
              Manufacturing teams hold years of records inside ERP systems, yet standard
              screens rarely provide the bulk exports or cross-module views needed daily.
              Where supported and permitted, we connect via read-only SQL, approved APIs,
              or ODBC and use Python to clean, combine, and automate reporting without
              changing live ERP records.
            </p>

            {/* Compact Dark Pipeline Strip */}
            <div className="digital-mini-pipeline">
              <div className="digital-mini-head mono">
                <span>FROM LOCKED-IN RECORDS TO USEFUL DECISIONS</span>
                <span style={{ color: '#d5f34a' }}>READ-ONLY</span>
              </div>
              <div className="digital-flow">
                {ERP_FLOW_STEPS.map((step) => (
                  <div key={step.num} className="digital-flow-step">
                    <b>{step.num}</b>
                    {step.title}
                    <br />
                    {step.sub}
                  </div>
                ))}
              </div>
            </div>

            <div className="tags" style={{ marginTop: 16 }}>
              {ERP_STACK_TAGS.map((tag) => (
                <span key={tag} className="tag">
                  {tag}
                </span>
              ))}
            </div>

            <div className="digital-left-actions">
              <button
                type="button"
                className="btn"
                onClick={() => scrollToContact('ERP SQL / API data integration')}
              >
                Discuss ERP data requirements <span aria-hidden="true">↗</span>
              </button>
            </div>
          </motion.div>

          {/* Right Column: All 4 Everyday ERP Problem Blocks Combined */}
          <div className="digital-right-col">
            <div className="erp-studio-header">
              <span className="mono" style={{ color: '#5e6258', fontSize: 10 }}>
                FOUR EVERYDAY ERP PROBLEMS // FOUR CLEARER DECISIONS
              </span>
              <span className="mono" style={{ color: '#8da91b', fontSize: 10 }}>
                CUSTOM DASHBOARDS
              </span>
            </div>

            <div className="erp-compact-grid">
              {ERP_TOOLS.map((tool, idx) => {
                const Icon = TOOL_ICONS[tool.icon] || LayoutGrid;
                return (
                  <motion.article
                    key={tool.code}
                    className="erp-mini-card"
                    initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{
                      duration: reducedMotion ? 0 : 0.4,
                      delay: reducedMotion ? 0 : idx * 0.06,
                    }}
                  >
                    <div className="erp-mini-top">
                      <span className="erp-tool-code mono">{tool.code}</span>
                      <span className="erp-mini-icon" aria-hidden="true">
                        <Icon size={15} strokeWidth={1.8} />
                      </span>
                    </div>

                    <h3>{tool.title}</h3>
                    <p className="erp-mini-desc">{tool.description}</p>

                    <div className="erp-mini-specs">
                      <div>
                        <span className="erp-spec-label mono">DATA REQUIRED</span>
                        <p className="erp-spec-text">{tool.dataRequired}</p>
                      </div>
                      <div>
                        <span className="erp-spec-label mono">WHAT YOU GET</span>
                        <p className="erp-spec-text">{tool.whatYouGet}</p>
                      </div>
                    </div>

                    <div className="erp-tool-foot">
                      <span className="erp-tool-tag mono">{tool.footerTag}</span>
                      <button
                        type="button"
                        className="erp-tool-cta mono"
                        onClick={() => scrollToContact(tool.serviceValue)}
                      >
                        DISCUSS <span aria-hidden="true">↗</span>
                      </button>
                    </div>
                  </motion.article>
                );
              })}
            </div>

            <div className="erp-delivery-note">
              <strong>How delivery works:</strong> MECHVANTA reviews your ERP tables or
              approved APIs, field meanings, and data quality first. Illustrative scope
              only—outputs depend on authorised read-only access and ERP structure; no
              live ERP records are changed.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
