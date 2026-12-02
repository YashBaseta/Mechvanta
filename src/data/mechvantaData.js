export const NAV_LINKS = [
  { id: 'intro', label: 'Identity' },
  { id: 'services', label: 'Services' },
  { id: 'cad', label: 'CAD Automation' },
  { id: 'industries', label: 'Industries' },
  { id: 'process', label: 'How We Work' },
  { id: 'portfolio', label: 'Demonstrations' },
  { id: 'about', label: 'About' },
];

export const VALUE_PILLARS = [
  {
    code: '01',
    title: 'OEM-Independent',
    description: 'Engineering support when the original equipment route is unavailable, unresponsive, or discontinued.',
    metricLabel: 'CONTINUITY',
  },
  {
    code: '02',
    title: 'Requirement-Led',
    description: 'Practical mechanical and software solutions shaped directly around your application and constraints.',
    metricLabel: 'SCOPED',
  },
  {
    code: '03',
    title: 'CAD-Focused',
    description: 'Deep capability across mechanical design, 3D modelling, assembly visualisation, and custom CAD tools.',
    metricLabel: 'PRECISION',
  },
  {
    code: '04',
    title: 'One-to-One Support',
    description: 'Direct engineering collaboration with your team from initial problem review to deliverable handover.',
    metricLabel: 'DIRECT',
  },
];

export const SERVICES = [
  {
    id: 'oem-support',
    index: 'SVC-01',
    title: 'OEM-Independent Engineering Support',
    shortLabel: 'OEM Support',
    summary:
      'When an OEM is unresponsive, discontinues a product, or cannot support a custom requirement, we assess the machine or component issue and engineer a practical path forward.',
    deliverables: [
      'Technical issue assessment & continuity options',
      'Replacement component documentation',
      'Engineering review without OEM lock-in',
    ],
    ctaLabel: 'Discuss an OEM support issue',
    serviceSelectValue: 'OEM-independent engineering support',
    targetSection: '#contact',
    visualType: 'oemBridge',
  },
  {
    id: 'reverse-engineering',
    index: 'SVC-02',
    title: 'Reverse Engineering',
    shortLabel: 'Reverse Engineering',
    summary:
      'Recreate mechanical components from physical samples, field measurements, legacy sketches, or partial references into structured 3D CAD models and manufacturing drawings.',
    deliverables: [
      'Physical-to-digital dimensional reconstruction',
      'Parametric 3D CAD part & assembly models',
      'Manufacturing-ready 2D engineering drawings',
    ],
    ctaLabel: 'Discuss a component',
    serviceSelectValue: 'Reverse engineering',
    targetSection: '#contact',
    visualType: 'scanToCad',
  },
  {
    id: 'cad-modelling',
    index: 'SVC-03',
    title: '3D CAD Modelling & Design',
    shortLabel: '3D CAD Design',
    summary:
      'Part modelling, sub-assemblies, sheet-metal concepts, machine components, and detailed engineering documentation built with disciplined mechanical CAD workflows.',
    deliverables: [
      'Parametric parts & multi-level assemblies',
      'Sheet-metal & fabricated structures',
      'Detailed GD&T and fabrication drawings',
    ],
    ctaLabel: 'Discuss a design task',
    serviceSelectValue: '3D CAD modelling / mechanical design',
    targetSection: '#contact',
    visualType: 'wireToSolid',
  },
  {
    id: 'animation-visualisation',
    index: 'SVC-04',
    title: '3D Animation & Visualisation',
    shortLabel: '3D Visualisation',
    summary:
      'Convert complex CAD assemblies into clear machine-operation sequences, exploded assembly breakdowns, and technical visualisations for customers or internal teams.',
    deliverables: [
      'Exploded assembly & maintenance sequences',
      'Machine kinematic & operational walkthroughs',
      'High-clarity technical presentation visuals',
    ],
    ctaLabel: 'Discuss an animation',
    serviceSelectValue: '3D animation / visualisation',
    targetSection: '#contact',
    visualType: 'explodedSequence',
  },
  {
    id: 'cad-automation',
    index: 'SVC-05',
    title: 'CAD Automation & Custom Tools',
    shortLabel: 'CAD Automation',
    summary:
      'Build custom software tools and add-ins for SOLIDWORKS, Siemens Solid Edge, and AutoCAD to eliminate repetitive engineering tasks and extend beyond standard workflows.',
    deliverables: [
      'Custom macros, add-ins & API utilities',
      'Automated drawing, rule & BOM checks',
      'STEP intelligence & workflow automation',
    ],
    ctaLabel: 'Explore CAD automation',
    serviceSelectValue: 'CAD automation (SOLIDWORKS / Solid Edge / AutoCAD)',
    targetSection: '#cad',
    visualType: 'automationPipeline',
  },
  {
    id: 'machine-design',
    index: 'SVC-06',
    title: 'Custom Machine Design Support',
    shortLabel: 'Machine Design',
    summary:
      'Mechanical design assistance for custom machine concepts, mechanisms, plant layouts, sub-assemblies, and engineering documentation scoped directly to project needs.',
    deliverables: [
      'Mechanism & concept architecture',
      'Equipment layouts & drive integration',
      'Scoped assembly & documentation support',
    ],
    ctaLabel: 'Discuss your project',
    serviceSelectValue: 'Custom machine design support',
    targetSection: '#contact',
    visualType: 'mechanismLinkage',
  },
];

export const CAD_PLATFORMS = [
  {
    id: 'solidworks',
    name: 'SOLIDWORKS',
    badge: 'API / Add-In / Macro',
    focus: 'Parametric assemblies, custom property validation, automated drawing pipelines, and BOM intelligence.',
  },
  {
    id: 'solid-edge',
    name: 'Siemens Solid Edge',
    badge: 'API / Synchronous & Ordered',
    focus: 'Assembly structure analysis, part similarity checks, custom engineering rule verification, and batch utilities.',
  },
  {
    id: 'autocad',
    name: 'AutoCAD',
    badge: '.NET / LISP / Script',
    focus: '2D drafting standardisation, title-block & layer rule checks, repetitive layout automation, and batch export.',
  },
  {
    id: 'step',
    name: 'STEP Intelligence',
    badge: 'ISO 10303 / Neutral CAD',
    focus: 'Extracting geometry, bounding envelopes, face/hole signatures, and preliminary manufacturing insights from imported STEP files.',
  },
];

export const CAD_MODULES = [
  {
    id: 'find',
    code: '01 / FIND',
    title: 'Duplicate & Similar Part Search',
    headline: 'Detect geometric overlap before creating new part numbers.',
    summary:
      'Compare part dimensions, volume, bounding boxes, and feature signatures across folders or assemblies to surface existing or near-identical components.',
    inputLabel: 'Target Model + Component Library',
    outputLabel: 'Ranked Similarity Matches',
    telemetry: [
      { label: 'MATCH MODE', value: 'Geometry & Bounding Signature' },
      { label: 'COMPARE SCOPE', value: 'Local Vault / Assembly Tree' },
      { label: 'OUTCOME', value: 'Reduce Duplicate Part Creation' },
    ],
    visualMode: 'similarity',
  },
  {
    id: 'trace',
    code: '02 / TRACE',
    title: 'Change Impact Analysis',
    headline: 'See every dependent assembly and drawing before editing a dimension.',
    summary:
      'Map parent-child relationships across multi-level assemblies and drawings so engineering teams understand downstream impact prior to releasing revisions.',
    inputLabel: 'Modified Part / Revision Candidate',
    outputLabel: 'Affected Assemblies & Drawings Map',
    telemetry: [
      { label: 'GRAPH TRACE', value: 'Part -> Sub-Assembly -> Top Level' },
      { label: 'LINK CHECK', value: 'Drawings, Mates & Configurations' },
      { label: 'OUTCOME', value: 'Controlled Engineering Changes' },
    ],
    visualMode: 'impact',
  },
  {
    id: 'check',
    code: '03 / CHECK',
    title: 'Engineering Rule Checking',
    headline: 'Automate repetitive design & drafting verification checks.',
    summary:
      'Run customer-defined rules against CAD models and drawings—checking metadata completeness, thickness consistency, naming conventions, and design standards.',
    inputLabel: 'Active Part / Assembly / Drawing',
    outputLabel: 'Pass / Review Checklist Report',
    telemetry: [
      { label: 'RULE ENGINE', value: 'Custom Company Standards' },
      { label: 'VALIDATION', value: 'Metadata, Geometry & Sheet Checks' },
      { label: 'OUTCOME', value: 'Consistent Release Readiness' },
    ],
    visualMode: 'rules',
  },
  {
    id: 'understand',
    code: '04 / UNDERSTAND',
    title: 'Imported STEP Intelligence',
    headline: 'Turn dumb neutral STEP solids into actionable engineering data.',
    summary:
      'Inspect imported STEP assemblies and parts to extract component counts, envelope dimensions, hole/bend indicators, and structural summaries without manual measuring.',
    inputLabel: 'Neutral .STP / .STEP Assembly',
    outputLabel: 'Structured Component & Feature Digest',
    telemetry: [
      { label: 'FORMAT', value: 'AP203 / AP214 / AP242 STEP' },
      { label: 'EXTRACTION', value: 'Bodies, Envelopes & Hole Counts' },
      { label: 'OUTCOME', value: 'Faster Review of Supplier Files' },
    ],
    visualMode: 'step',
  },
  {
    id: 'estimate',
    code: '05 / ESTIMATE',
    title: 'Preliminary Cost Estimation Tools',
    headline: 'Generate early manufacturing cost indicators directly from CAD parameters.',
    summary:
      'Combine extracted material volume, stock envelope, sheet-metal bend/cut lengths, or machining indicators with your shop parameters for rapid preliminary estimates.',
    inputLabel: 'CAD Geometry + Shop Cost Rules',
    outputLabel: 'Preliminary Cost Breakdown Sheet',
    telemetry: [
      { label: 'DRIVERS', value: 'Stock Mass, Cut Path & Operations' },
      { label: 'CALIBRATION', value: 'Configured to Customer Rates' },
      { label: 'OUTCOME', value: 'Earlier Quoting & Design Feedback' },
    ],
    visualMode: 'cost',
  },
  {
    id: 'automate',
    code: '06 / AUTOMATE',
    title: 'Customer-Specific CAD Workflows',
    headline: 'Automate multi-step repetitive CAD tasks tailored to your exact process.',
    summary:
      'From batch PDF/STEP exporting and property syncing to template-driven variant generation, we build custom utilities fitted to your CAD environment.',
    inputLabel: 'Repetitive Manual CAD Procedure',
    outputLabel: 'Single-Action Automated Pipeline',
    telemetry: [
      { label: 'INTEGRATION', value: 'SOLIDWORKS / Solid Edge / AutoCAD' },
      { label: 'EXECUTION', value: 'Batch Jobs & Guided Task Panes' },
      { label: 'OUTCOME', value: 'More Time for Core Engineering' },
    ],
    visualMode: 'workflow',
  },
];

export const INDUSTRIES = [
  {
    id: 'packaging',
    name: 'Packaging Machinery',
    tag: 'IND-01',
    focus: 'Format-part reverse engineering, cam/linkage mechanisms, guarding layouts, and change-part CAD families.',
    applicableServices: ['Reverse Engineering', '3D Animation & Visualisation', 'Custom Machine Design Support'],
  },
  {
    id: 'conveyor',
    name: 'Conveyor Systems',
    tag: 'IND-02',
    focus: 'Modular frame assemblies, roller/belt drive integration, transfer chutes, and automated layout variants.',
    applicableServices: ['3D CAD Modelling & Design', 'CAD Automation & Custom Tools', 'Custom Machine Design Support'],
  },
  {
    id: 'material-handling',
    name: 'Material Handling',
    tag: 'IND-03',
    focus: 'Structural weldments, lift/transfer mechanisms, custom fixtures, and legacy wear-part reconstruction.',
    applicableServices: ['OEM-Independent Engineering Support', 'Reverse Engineering', '3D CAD Modelling & Design'],
  },
  {
    id: 'industrial-automation',
    name: 'Industrial Automation',
    tag: 'IND-04',
    focus: 'End-of-arm tooling concepts, actuator mounting assemblies, sensor brackets, and kinematic sequence visuals.',
    applicableServices: ['3D CAD Modelling & Design', '3D Animation & Visualisation', 'Custom Machine Design Support'],
  },
  {
    id: 'machine-building',
    name: 'Machine Building',
    tag: 'IND-05',
    focus: 'Full sub-assembly documentation, CAD rule checking, duplicate part reduction, and custom design utilities.',
    applicableServices: ['CAD Automation & Custom Tools', 'Custom Machine Design Support', '3D CAD Modelling & Design'],
  },
  {
    id: 'manufacturing',
    name: 'Manufacturing',
    tag: 'IND-06',
    focus: 'STEP file inspection for quoting, fixture/tooling models, manufacturing drawings, and cost estimation tools.',
    applicableServices: ['CAD Automation & Custom Tools', 'Reverse Engineering', '3D CAD Modelling & Design'],
  },
  {
    id: 'maintenance',
    name: 'Maintenance Engineering',
    tag: 'IND-07',
    focus: 'Replacing discontinued OEM spares, reconstructing worn mechanical parts, and creating assembly sequence guides.',
    applicableServices: ['OEM-Independent Engineering Support', 'Reverse Engineering', '3D Animation & Visualisation'],
  },
  {
    id: 'product-development',
    name: 'Product Development',
    tag: 'IND-08',
    focus: 'Concept-to-CAD mechanical detailing, exploded product visualisations, and design iteration workflows.',
    applicableServices: ['3D CAD Modelling & Design', '3D Animation & Visualisation', 'CAD Automation & Custom Tools'],
  },
];

export const WORKFLOW_STEPS = [
  {
    step: '01',
    phase: 'LISTEN',
    title: 'Understand the Requirement',
    description:
      'Share the machine issue, CAD bottleneck, physical sample, sketch, or drawing you are working with. You do not need to pre-select a technical method.',
    artifact: 'Problem brief, references, CAD format & constraints',
  },
  {
    step: '02',
    phase: 'REVIEW',
    title: 'Review & Define Scope',
    description:
      'We inspect available information, platform/API feasibility, tolerances, and target outputs so the engineering scope is transparent before work starts.',
    artifact: 'Clear deliverables, inputs needed & execution plan',
  },
  {
    step: '03',
    phase: 'DEVELOP',
    title: 'Develop the Solution',
    description:
      'Mechanical modelling, reverse engineering, 3D animation, or custom CAD software development is executed systematically with engineering discipline.',
    artifact: 'Iterative review milestones & technical validation',
  },
  {
    step: '04',
    phase: 'DELIVER',
    title: 'Deliver & Hand Over',
    description:
      'We deliver the agreed CAD files, drawings, animations, or custom software tools cleanly and support review and handover within the defined scope.',
    artifact: 'Structured files, documentation & handover support',
  },
];

/**
 * Clearly labelled capability demonstration concepts (illustrative placeholders
 * until verified customer case studies are published).
 */
export const PORTFOLIO_DEMOS = [
  {
    id: 'demo-gearbox-re',
    badge: 'DEMONSTRATION CONCEPT',
    category: 'Reverse Engineering & OEM Support',
    title: 'Legacy Gearbox Housing & Shaft Reconstruction',
    summary:
      'Illustrative reverse-engineering workflow showing how a worn, undocumented transmission assembly is measured, reconstructed into parametric 3D CAD, and issued with manufacturing drawings.',
    workflowTags: ['Physical Measurement', 'Parametric 3D CAD', '2D Fabrication Drawings'],
    visualMode: 'gearbox',
    deliverablePreview: 'STEP / Native CAD Assembly + Sectioned Manufacturing Drawing Set',
  },
  {
    id: 'demo-step-estimator',
    badge: 'DEMONSTRATION CONCEPT',
    category: 'CAD Automation & STEP Intelligence',
    title: 'Automated STEP Envelope & Similarity Inspector',
    summary:
      'Illustrative custom software utility demonstrating imported STEP body inspection, hole/bend summary extraction, and geometric similarity comparison against an existing part library.',
    workflowTags: ['STEP Inspection', 'Similarity Matching', 'Preliminary Cost Signals'],
    visualMode: 'inspector',
    deliverablePreview: 'Custom CAD Add-In / Standalone Inspector + Structured Export',
  },
  {
    id: 'demo-conveyor-anim',
    badge: 'DEMONSTRATION CONCEPT',
    category: 'Machine Design & 3D Visualisation',
    title: 'Modular Transfer Conveyor Assembly & Sequence',
    summary:
      'Illustrative mechanical design and exploded 3D visualisation concept demonstrating drive integration, frame modularity, and maintenance assembly order for technical teams.',
    workflowTags: ['Assembly Architecture', 'Exploded Sequence', 'Maintenance Visuals'],
    visualMode: 'conveyor',
    deliverablePreview: '3D Assembly Model + Exploded Operation Visualisation',
  },
];

export const ABOUT_PRINCIPLES = [
  'Understand the real mechanical application before recommending tools or work.',
  'Focus on practical, clearly scoped deliverables without unnecessary complexity.',
  'Combine mechanical engineering judgment with CAD API and software craftsmanship.',
  'Collaborate directly alongside your internal engineering and maintenance teams.',
];
