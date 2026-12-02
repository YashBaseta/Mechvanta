import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, CheckCircle2, Cpu, SearchCheck } from 'lucide-react';
import { CAD_MODULES, CAD_PLATFORMS } from '../data/mechvantaData';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import { ScrollSectionHeader } from './ScrollPrimitives';

function CadConsoleDiagram({ visualMode, platformName, reducedMotion }) {
  switch (visualMode) {
    case 'similarity':
      return (
        <svg viewBox="0 0 420 190" width="100%" height="190" aria-label="Duplicate and similar part search diagram">
          <rect x="20" y="34" width="104" height="122" rx="6" fill="#FFFFFF" stroke="#0057FF" strokeWidth="1.5" />
          <text x="72" y="56" textAnchor="middle" fill="#0057FF" fontSize="9" fontWeight="700" fontFamily="JetBrains Mono">QUERY PART</text>
          <polygon points="72,74 102,90 102,126 42,126 42,90" fill="rgba(0,87,255,0.12)" stroke="#0057FF" strokeWidth="1.4" />
          <circle cx="72" cy="106" r="10" fill="#FFFFFF" stroke="#E6391A" strokeWidth="1.4" />

          <path d="M132 95 H178" stroke="#0057FF" strokeDasharray="5 3" strokeWidth="1.4" />
          <text x="155" y="84" textAnchor="middle" fill="#475569" fontSize="8" fontFamily="JetBrains Mono">COMPARE</text>

          {[
            { y: 24, name: 'PRT-1042 (Exact Shape)', tag: 'MATCH CANDIDATE', color: '#059669' },
            { y: 78, name: 'PRT-0891 (Shared Bore)', tag: 'SIMILAR PROFILE', color: '#0057FF' },
            { y: 132, name: 'PRT-2110 (Variant B)', tag: 'ENVELOPE OVERLAP', color: '#64748B' },
          ].map((row, i) => (
            <motion.g
              key={row.name}
              initial={reducedMotion ? { opacity: 1 } : { opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.25, delay: reducedMotion ? 0 : i * 0.08 }}
            >
              <rect x="188" y={row.y} width="212" height="42" rx="5" fill="#FFFFFF" stroke={row.color} strokeWidth="1.3" />
              <text x="200" y={row.y + 18} fill="#0B1320" fontSize="9.5" fontWeight="600" fontFamily="JetBrains Mono">{row.name}</text>
              <text x="200" y={row.y + 32} fill={row.color} fontSize="8" fontWeight="600" fontFamily="JetBrains Mono">{row.tag}</text>
            </motion.g>
          ))}
        </svg>
      );

    case 'impact':
      return (
        <svg viewBox="0 0 420 190" width="100%" height="190" aria-label="Change impact analysis dependency graph">
          <rect x="18" y="72" width="112" height="46" rx="5" fill="rgba(230,57,26,0.09)" stroke="#E6391A" strokeWidth="1.6" />
          <text x="74" y="92" textAnchor="middle" fill="#E6391A" fontSize="8.5" fontWeight="700" fontFamily="JetBrains Mono">EDITED PART</text>
          <text x="74" y="106" textAnchor="middle" fill="#0B1320" fontSize="9" fontWeight="600" fontFamily="JetBrains Mono">SHAFT-REV-B</text>

          <path d="M130 95 C160 95 162 46 190 46" fill="none" stroke="#0057FF" strokeWidth="1.5" />
          <path d="M130 95 H190" fill="none" stroke="#0057FF" strokeWidth="1.5" />
          <path d="M130 95 C160 95 162 144 190 144" fill="none" stroke="#E6391A" strokeWidth="1.5" strokeDasharray="4 3" />

          {[
            { y: 26, title: 'SUB-ASM-DRIVE', status: 'MATE CHECK' },
            { y: 75, title: 'DRW-SHAFT-02', status: 'VIEW UPDATE' },
            { y: 124, title: 'TOP-LINE-ASSY', status: 'FIT REVIEW' },
          ].map((node, i) => (
            <motion.g
              key={node.title}
              initial={reducedMotion ? { opacity: 1 } : { opacity: 0, x: 8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.25, delay: reducedMotion ? 0 : i * 0.08 }}
            >
              <rect x="190" y={node.y} width="122" height="40" rx="5" fill="#FFFFFF" stroke="#0057FF" strokeWidth="1.2" />
              <text x="202" y={node.y + 17} fill="#0B1320" fontSize="8.8" fontWeight="600" fontFamily="JetBrains Mono">{node.title}</text>
              <text x="202" y={node.y + 30} fill="#0057FF" fontSize="7.5" fontFamily="JetBrains Mono">{node.status}</text>
            </motion.g>
          ))}

          <rect x="330" y="66" width="74" height="58" rx="5" fill="#ECFDF5" stroke="#059669" strokeWidth="1.3" />
          <text x="367" y="91" textAnchor="middle" fill="#059669" fontSize="8.5" fontWeight="700" fontFamily="JetBrains Mono">IMPACT</text>
          <text x="367" y="105" textAnchor="middle" fill="#0B1320" fontSize="8" fontFamily="JetBrains Mono">TRACED</text>
        </svg>
      );

    case 'rules':
      return (
        <svg viewBox="0 0 420 190" width="100%" height="190" aria-label="Automated engineering rule checking report">
          {[
            { y: 22, rule: 'RULE 01 // Part Property & Material Assigned', badge: 'PASS', color: '#059669' },
            { y: 64, rule: 'RULE 02 // Sheet-Metal Bend Relief & Thickness', badge: 'PASS', color: '#059669' },
            { y: 106, rule: 'RULE 03 // Drawing Title Block & Scale Match', badge: 'FLAG', color: '#E6391A' },
            { y: 148, rule: `RULE 04 // ${platformName} Naming Standard`, badge: 'PASS', color: '#059669' },
          ].map((item, i) => (
            <motion.g
              key={item.rule}
              initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25, delay: reducedMotion ? 0 : i * 0.06 }}
            >
              <rect x="18" y={item.y} width="384" height="32" rx="4" fill="#FFFFFF" stroke="#C3D0E0" />
              <text x="30" y={item.y + 20} fill="#0B1320" fontSize="9.2" fontWeight="500" fontFamily="JetBrains Mono">{item.rule}</text>
              <rect x="336" y={item.y + 6} width="54" height="20" rx="3" fill="#F8FAFC" stroke={item.color} />
              <text x="363" y={item.y + 19} textAnchor="middle" fill={item.color} fontSize="8" fontWeight="700" fontFamily="JetBrains Mono">{item.badge}</text>
            </motion.g>
          ))}
        </svg>
      );

    case 'step':
      return (
        <svg viewBox="0 0 420 190" width="100%" height="190" aria-label="Imported STEP intelligence extraction">
          <rect x="18" y="28" width="144" height="134" rx="6" fill="#FFFFFF" stroke="#0057FF" strokeWidth="1.4" />
          <text x="90" y="48" textAnchor="middle" fill="#0057FF" fontSize="9" fontWeight="700" fontFamily="JetBrains Mono">IMPORTED .STEP</text>
          <polygon points="52,70 128,70 138,108 118,142 62,142 42,108" fill="rgba(0,87,255,0.1)" stroke="#0057FF" strokeWidth="1.5" />
          <circle cx="74" cy="104" r="8" fill="#FFFFFF" stroke="#E6391A" strokeWidth="1.4" />
          <circle cx="106" cy="104" r="8" fill="#FFFFFF" stroke="#E6391A" strokeWidth="1.4" />

          <path d="M168 95 H198" stroke="#0057FF" strokeWidth="1.6" />
          <rect x="204" y="28" width="198" height="134" rx="6" fill="#FFFFFF" stroke="#C3D0E0" />
          <text x="220" y="52" fill="#0057FF" fontSize="8.5" fontWeight="700" fontFamily="JetBrains Mono">EXTRACTED INTELLIGENCE</text>
          <text x="220" y="76" fill="#0B1320" fontSize="9" fontFamily="JetBrains Mono">• Solid Bodies &amp; Tree Structure</text>
          <text x="220" y="98" fill="#0B1320" fontSize="9" fontFamily="JetBrains Mono">• Bounding Box (X · Y · Z)</text>
          <text x="220" y="120" fill="#0B1320" fontSize="9" fontFamily="JetBrains Mono">• Cylindrical Faces &amp; Hole Map</text>
          <text x="220" y="142" fill="#059669" fontSize="9" fontWeight="600" fontFamily="JetBrains Mono">• Surface Area &amp; Stock Volume</text>
        </svg>
      );

    case 'cost':
      return (
        <svg viewBox="0 0 420 190" width="100%" height="190" aria-label="Preliminary CAD manufacturing cost estimation">
          <rect x="20" y="26" width="160" height="138" rx="6" fill="#FFFFFF" stroke="#0057FF" strokeWidth="1.4" />
          <text x="34" y="48" fill="#0057FF" fontSize="8.5" fontWeight="700" fontFamily="JetBrains Mono">CAD PARAMETERS</text>
          <text x="34" y="74" fill="#0B1320" fontSize="9" fontFamily="JetBrains Mono">Stock Envelope</text>
          <text x="34" y="96" fill="#0B1320" fontSize="9" fontFamily="JetBrains Mono">Material Mass</text>
          <text x="34" y="118" fill="#0B1320" fontSize="9" fontFamily="JetBrains Mono">Cut / Bend Features</text>
          <text x="34" y="140" fill="#0B1320" fontSize="9" fontFamily="JetBrains Mono">Hole Operations</text>

          <path d="M186 95 H214" stroke="#E6391A" strokeWidth="1.6" />

          <rect x="220" y="26" width="180" height="138" rx="6" fill="#FFFFFF" stroke="#E6391A" strokeWidth="1.3" />
          <text x="234" y="48" fill="#E6391A" fontSize="8.5" fontWeight="700" fontFamily="JetBrains Mono">PRELIMINARY BREAKDOWN</text>
          {[
            { y: 66, w: 120, label: 'Raw Material' },
            { y: 94, w: 96, label: 'Machining / Laser' },
            { y: 122, w: 72, label: 'Setup & Finish' },
          ].map((bar) => (
            <g key={bar.label}>
              <text x="234" y={bar.y + 10} fill="#475569" fontSize="8" fontFamily="JetBrains Mono">{bar.label}</text>
              <rect x="234" y={bar.y + 14} width={bar.w} height="7" rx="2" fill="#0057FF" fillOpacity="0.85" />
            </g>
          ))}
        </svg>
      );

    case 'workflow':
    default:
      return (
        <svg viewBox="0 0 420 190" width="100%" height="190" aria-label="Custom automated CAD workflow pipeline">
          <line x1="56" y1="95" x2="364" y2="95" stroke="#CBD5E1" strokeWidth="2.5" />
          {[
            { x: 26, code: '01', label: 'INPUT' },
            { x: 122, code: '02', label: 'VALIDATE' },
            { x: 218, code: '03', label: 'GENERATE' },
            { x: 314, code: '04', label: 'EXPORT' },
          ].map((step) => (
            <g key={step.code}>
              <rect x={step.x} y="62" width="76" height="66" rx="6" fill="#FFFFFF" stroke="#0057FF" strokeWidth="1.4" />
              <text x={step.x + 38} y="84" textAnchor="middle" fill="#0057FF" fontSize="8" fontWeight="700" fontFamily="JetBrains Mono">{step.code}</text>
              <text x={step.x + 38} y="105" textAnchor="middle" fill="#0B1320" fontSize="9.5" fontWeight="600" fontFamily="JetBrains Mono">{step.label}</text>
            </g>
          ))}
          {!reducedMotion && (
            <motion.circle
              cy="95"
              r="5"
              fill="#E6391A"
              animate={{ cx: [64, 352] }}
              transition={{ duration: 2.5, repeat: Infinity, ease: 'linear' }}
            />
          )}
        </svg>
      );
  }
}

export default function CadAutomationSection({ onSelectService }) {
  const [selectedPlatformId, setSelectedPlatformId] = useState(CAD_PLATFORMS[0].id);
  const [selectedModuleId, setSelectedModuleId] = useState(CAD_MODULES[0].id);
  const reducedMotion = usePrefersReducedMotion();

  const activePlatform =
    CAD_PLATFORMS.find((p) => p.id === selectedPlatformId) || CAD_PLATFORMS[0];
  const activeModule =
    CAD_MODULES.find((m) => m.id === selectedModuleId) || CAD_MODULES[0];

  const handleRequestAutomation = () => {
    onSelectService?.('CAD automation (SOLIDWORKS / Solid Edge / AutoCAD)');
    document.getElementById('contact')?.scrollIntoView({
      behavior: reducedMotion ? 'auto' : 'smooth',
    });
  };

  return (
    <section id="cad" className="section-band section-band--obsidian">
      <div className="container">
        <ScrollSectionHeader
          eyebrow="ENGINEERING SOFTWARE AUTOMATION"
          title={
            <>
              Your CAD software can do more.
              <br />
              We build the tools.
            </>
          }
          copy="Engineering teams rely on SOLIDWORKS, Siemens Solid Edge, and AutoCAD daily. MECHVANTA identifies time-consuming manual operations and develops custom software tailored to your actual design workflow."
        />

        {/* Supported Platforms Selector */}
        <div className="cad-platforms-bar" role="tablist" aria-label="CAD platforms">
          {CAD_PLATFORMS.map((platform, idx) => {
            const isActive = platform.id === selectedPlatformId;
            return (
              <motion.button
                key={platform.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                className={`cad-platform-tab ${isActive ? 'cad-platform-tab--active' : ''}`}
                onClick={() => setSelectedPlatformId(platform.id)}
                initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: reducedMotion ? 0 : 0.42,
                  delay: reducedMotion ? 0 : idx * 0.06,
                }}
              >
                <small>{platform.badge}</small>
                <strong>{platform.name}</strong>
                <p>{platform.focus}</p>
              </motion.button>
            );
          })}
        </div>

        {/* Interactive Automation Console */}
        <div className="cad-studio-grid">
          <div className="cad-module-list" role="tablist" aria-label="CAD automation modules">
            {CAD_MODULES.map((mod, idx) => {
              const isActive = mod.id === selectedModuleId;
              return (
                <motion.button
                  key={mod.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`cad-module-btn ${isActive ? 'cad-module-btn--active' : ''}`}
                  onClick={() => setSelectedModuleId(mod.id)}
                  initial={reducedMotion ? { opacity: 1 } : { opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: reducedMotion ? 0 : 0.38,
                    delay: reducedMotion ? 0 : idx * 0.05,
                  }}
                >
                  <div>
                    <span className="cad-module-code">{mod.code}</span>
                    <strong>{mod.title}</strong>
                  </div>
                  <SearchCheck
                    size={18}
                    color={isActive ? '#0057FF' : '#64748B'}
                    aria-hidden="true"
                  />
                </motion.button>
              );
            })}
          </div>

          <motion.div
            className="cad-console"
            role="tabpanel"
            aria-live="polite"
            initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 20, scale: 0.98 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: reducedMotion ? 0 : 0.52, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="cad-console-topbar">
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                <Cpu size={14} color="#0057FF" aria-hidden="true" />
                <span>
                  MODULE PREVIEW // {activePlatform.name.toUpperCase()} · {activeModule.code}
                </span>
              </span>
              <span style={{ color: '#059669', fontWeight: 700 }}>INTERACTIVE SIMULATION</span>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={`${activeModule.id}-${activePlatform.id}`}
                className="cad-console-body"
                initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
                transition={{ duration: reducedMotion ? 0 : 0.22 }}
              >
                <div>
                  <h3 style={{ fontSize: '1.35rem', marginBottom: 8 }}>
                    {activeModule.headline}
                  </h3>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: 1.65 }}>
                    {activeModule.summary}
                  </p>
                </div>

                <div className="cad-diagram-stage">
                  <CadConsoleDiagram
                    visualMode={activeModule.visualMode}
                    platformName={activePlatform.name}
                    reducedMotion={reducedMotion}
                  />
                </div>

                <div className="cad-telemetry-grid">
                  {activeModule.telemetry.map((item) => (
                    <div key={item.label} className="cad-telemetry-cell">
                      <span>{item.label}</span>
                      <strong>{item.value}</strong>
                    </div>
                  ))}
                </div>

                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    flexWrap: 'wrap',
                    gap: 12,
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.72rem',
                    color: 'var(--text-secondary)',
                  }}
                >
                  <span>
                    <CheckCircle2
                      size={13}
                      color="#059669"
                      style={{ verticalAlign: 'middle', marginRight: 6 }}
                      aria-hidden="true"
                    />
                    Input: {activeModule.inputLabel} → Output: {activeModule.outputLabel}
                  </span>
                </div>
              </motion.div>
            </AnimatePresence>
          </motion.div>
        </div>

        <motion.div
          className="cad-scope-note"
          initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: reducedMotion ? 0 : 0.45 }}
        >
          <span>
            <strong>Technical Feasibility Note:</strong> Available automation scope depends
            on your CAD platform, API access, file formats, and internal engineering workflow.
            We review the task first and define a practical development scope.
          </span>
          <button type="button" className="btn btn--primary" onClick={handleRequestAutomation}>
            Request CAD Automation Discussion
            <ArrowUpRight size={16} aria-hidden="true" />
          </button>
        </motion.div>
      </div>
    </section>
  );
}
