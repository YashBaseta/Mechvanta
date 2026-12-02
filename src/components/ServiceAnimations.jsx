import { motion } from 'framer-motion';

export default function ServiceAnimation({ type, reducedMotion }) {
  const repeatInf = reducedMotion ? 0 : Infinity;

  switch (type) {
    case 'oemBridge':
      return (
        <svg viewBox="0 0 280 110" width="100%" height="110" aria-hidden="true">
          <rect x="20" y="34" width="64" height="42" rx="4" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="1.2" />
          <text x="52" y="53" textAnchor="middle" fill="#64748B" fontSize="8" fontFamily="JetBrains Mono">OEM</text>
          <text x="52" y="65" textAnchor="middle" fill="#E6391A" fontSize="7" fontFamily="JetBrains Mono">OFFLINE</text>

          {/* Broken direct line */}
          <line x1="88" y1="55" x2="122" y2="55" stroke="#E6391A" strokeWidth="1.4" strokeDasharray="3 3" />
          <path d="M126 48 L138 62 M138 48 L126 62" stroke="#E6391A" strokeWidth="1.6" />

          {/* MECHVANTA bypass path */}
          <path
            d="M52 34 V16 H228 V34"
            fill="none"
            stroke="#0057FF"
            strokeWidth="1.6"
            strokeDasharray="6 4"
            strokeOpacity="0.55"
          />
          {!reducedMotion && (
            <motion.circle
              r="3.5"
              fill="#0057FF"
              animate={{
                cx: [52, 52, 228, 228],
                cy: [34, 16, 16, 34],
              }}
              transition={{ duration: 2.6, repeat: repeatInf, ease: 'linear' }}
            />
          )}
          <rect x="108" y="8" width="64" height="16" rx="3" fill="#EDF3FF" stroke="#0057FF" strokeWidth="1.1" />
          <text x="140" y="19" textAnchor="middle" fill="#0057FF" fontSize="7.5" fontWeight="700" fontFamily="JetBrains Mono">MECHVANTA</text>

          <rect x="196" y="34" width="64" height="42" rx="4" fill="#FFFFFF" stroke="#0057FF" strokeWidth="1.4" />
          <text x="228" y="53" textAnchor="middle" fill="#0B1320" fontSize="8" fontWeight="600" fontFamily="JetBrains Mono">PLANT</text>
          <text x="228" y="65" textAnchor="middle" fill="#059669" fontSize="7" fontWeight="700" fontFamily="JetBrains Mono">RUNNING</text>
        </svg>
      );

    case 'scanToCad':
      return (
        <svg viewBox="0 0 280 110" width="100%" height="110" aria-hidden="true">
          {/* Physical contour */}
          <path
            d="M44 80 L44 42 L76 42 L86 28 L126 28 L126 80 Z"
            fill="rgba(100,116,139,0.12)"
            stroke="#64748B"
            strokeWidth="1.4"
            strokeDasharray="3 2"
          />
          <circle cx="85" cy="57" r="11" fill="#FFFFFF" stroke="#64748B" strokeWidth="1.3" strokeDasharray="3 2" />

          {/* Arrow */}
          <path d="M138 55 H156" stroke="#475569" strokeWidth="1.4" />
          <path d="M151 50 L157 55 L151 60" fill="none" stroke="#475569" strokeWidth="1.4" />

          {/* Reconstructed CAD part */}
          <path
            d="M168 80 L168 42 L200 42 L210 28 L248 28 L248 80 Z"
            fill="rgba(0,87,255,0.1)"
            stroke="#0057FF"
            strokeWidth="1.7"
          />
          <circle cx="209" cy="57" r="11" fill="#FFFFFF" stroke="#0057FF" strokeWidth="1.6" />
          <line x1="168" y1="90" x2="248" y2="90" stroke="#E6391A" strokeWidth="1.1" />
          <text x="208" y="100" textAnchor="middle" fill="#E6391A" fontSize="7" fontWeight="600" fontFamily="JetBrains Mono">80.00 ±0.05</text>

          {/* Laser scan line */}
          {!reducedMotion && (
            <motion.line
              x1="36"
              x2="134"
              stroke="#E6391A"
              strokeWidth="1.8"
              animate={{ y1: [24, 84, 24], y2: [24, 84, 24] }}
              transition={{ duration: 2.8, repeat: repeatInf, ease: 'easeInOut' }}
            />
          )}
        </svg>
      );

    case 'wireToSolid':
      return (
        <svg viewBox="0 0 280 110" width="100%" height="110" aria-hidden="true">
          {/* Isometric wireframe cube/bracket */}
          <g stroke="#0057FF" strokeWidth="1.3" fill="none">
            <polygon points="140,18 198,42 140,66 82,42" strokeOpacity="0.8" />
            <polygon points="82,42 140,66 140,94 82,70" strokeOpacity="0.6" />
            <polygon points="198,42 140,66 140,94 198,70" strokeOpacity="0.65" />
          </g>
          {/* Animated solid fill layer */}
          <motion.g
            animate={reducedMotion ? { opacity: 0.9 } : { opacity: [0.15, 0.95, 0.15] }}
            transition={{ duration: 3.2, repeat: repeatInf, ease: 'easeInOut' }}
          >
            <polygon points="140,18 198,42 140,66 82,42" fill="rgba(0,87,255,0.22)" stroke="#0057FF" strokeWidth="1.4" />
            <polygon points="82,42 140,66 140,94 82,70" fill="rgba(100,116,139,0.42)" stroke="#0057FF" strokeWidth="1.2" />
            <polygon points="198,42 140,66 140,94 198,70" fill="rgba(148,163,184,0.45)" stroke="#0057FF" strokeWidth="1.2" />
            <ellipse cx="140" cy="42" rx="18" ry="8" fill="#FFFFFF" stroke="#E6391A" strokeWidth="1.4" />
          </motion.g>
          <text x="16" y="22" fill="#64748B" fontSize="7" fontFamily="JetBrains Mono">WIRE</text>
          <text x="234" y="22" fill="#0057FF" fontSize="7" fontWeight="700" fontFamily="JetBrains Mono">SOLID</text>
        </svg>
      );

    case 'explodedSequence':
      return (
        <svg viewBox="0 0 280 110" width="100%" height="110" aria-hidden="true">
          <line x1="28" y1="55" x2="252" y2="55" stroke="#0057FF" strokeDasharray="4 4" strokeOpacity="0.45" />
          <motion.rect
            x="64"
            y="34"
            width="24"
            height="42"
            rx="3"
            fill="#FFFFFF"
            stroke="#475569"
            strokeWidth="1.5"
            animate={reducedMotion ? { x: 0 } : { x: [0, -18, 0] }}
            transition={{ duration: 2.8, repeat: repeatInf, ease: 'easeInOut' }}
          />
          <rect x="122" y="24" width="36" height="62" rx="4" fill="rgba(0,87,255,0.12)" stroke="#0057FF" strokeWidth="1.7" />
          <circle cx="140" cy="55" r="12" fill="#FFFFFF" stroke="#E6391A" strokeWidth="1.5" />
          <motion.rect
            x="192"
            y="36"
            width="20"
            height="38"
            rx="3"
            fill="#FFFFFF"
            stroke="#475569"
            strokeWidth="1.5"
            animate={reducedMotion ? { x: 0 } : { x: [0, 18, 0] }}
            transition={{ duration: 2.8, repeat: repeatInf, ease: 'easeInOut' }}
          />
          <text x="140" y="101" textAnchor="middle" fill="#475569" fontSize="7" fontFamily="JetBrains Mono">
            AXIS EXPLODED SEQUENCE
          </text>
        </svg>
      );

    case 'automationPipeline':
      return (
        <svg viewBox="0 0 280 110" width="100%" height="110" aria-hidden="true">
          <line x1="40" y1="54" x2="240" y2="54" stroke="#CBD5E1" strokeWidth="2" />
          {[
            { x: 24, label: 'READ' },
            { x: 90, label: 'RULE' },
            { x: 156, label: 'BUILD' },
            { x: 222, label: 'STEP' },
          ].map((node, idx) => (
            <g key={node.label}>
              <motion.rect
                x={node.x}
                y="38"
                width="42"
                height="32"
                rx="4"
                fill="#FFFFFF"
                stroke="#0057FF"
                strokeWidth="1.3"
                animate={
                  reducedMotion
                    ? { strokeOpacity: 0.7 }
                    : { strokeOpacity: [0.35, 1, 0.35] }
                }
                transition={{
                  duration: 2.4,
                  repeat: repeatInf,
                  delay: idx * 0.45,
                }}
              />
              <text
                x={node.x + 21}
                y="57"
                textAnchor="middle"
                fill="#0B1320"
                fontSize="7.5"
                fontWeight="600"
                fontFamily="JetBrains Mono"
              >
                {node.label}
              </text>
            </g>
          ))}
          {!reducedMotion && (
            <motion.circle
              cy="54"
              r="3.5"
              fill="#E6391A"
              animate={{ cx: [45, 243] }}
              transition={{ duration: 2.4, repeat: repeatInf, ease: 'linear' }}
            />
          )}
        </svg>
      );

    case 'mechanismLinkage':
    default:
      return (
        <svg viewBox="0 0 280 110" width="100%" height="110" aria-hidden="true">
          <motion.g
            style={{ originX: '104px', originY: '55px' }}
            animate={reducedMotion ? {} : { rotate: 360 }}
            transition={{ duration: 8, repeat: repeatInf, ease: 'linear' }}
          >
            <circle cx="104" cy="55" r="24" fill="rgba(0,87,255,0.1)" stroke="#0057FF" strokeWidth="1.6" strokeDasharray="7 4" />
            <circle cx="104" cy="55" r="8" fill="#FFFFFF" stroke="#0B1320" strokeWidth="1.4" />
          </motion.g>
          <motion.g
            style={{ originX: '154px', originY: '55px' }}
            animate={reducedMotion ? {} : { rotate: -360 }}
            transition={{ duration: 8, repeat: repeatInf, ease: 'linear' }}
          >
            <circle cx="154" cy="55" r="18" fill="rgba(230,57,26,0.1)" stroke="#E6391A" strokeWidth="1.6" strokeDasharray="6 4" />
            <circle cx="154" cy="55" r="6" fill="#FFFFFF" stroke="#0B1320" strokeWidth="1.4" />
          </motion.g>
          <line x1="154" y1="55" x2="228" y2="55" stroke="#475569" strokeWidth="2.5" strokeLinecap="round" />
          <rect x="220" y="42" width="22" height="26" rx="3" fill="#FFFFFF" stroke="#0057FF" strokeWidth="1.4" />
        </svg>
      );
  }
}
