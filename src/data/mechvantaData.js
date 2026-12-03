export const NAV_LINKS = [
  { id: 'services', label: 'CAPABILITIES' },
  { id: 'digital', label: 'ERP & DATA' },
  { id: 'method', label: 'HOW WE WORK' },
  { id: 'industries', label: 'INDUSTRIES' },
  { id: 'about', label: 'ABOUT' },
  { id: 'faq', label: 'FAQ' },
];

export const TICKER_ITEMS = [
  'OEM-INDEPENDENT SUPPORT',
  'CAD SOFTWARE AUTOMATION',
  'REVERSE ENGINEERING',
  'ENGINEERING DRAWINGS',
  'ERP DATA & PYTHON AUTOMATION',
];

export const CAPABILITIES = [
  {
    no: '01 /',
    title: 'OEM-independent engineering support',
    serviceValue: 'OEM-independent engineering support',
    description:
      'When an OEM is unavailable, a component is discontinued or a machine needs engineering attention, we help assess the issue and define a practical next step. Scope depends on machine condition, available references and technical feasibility.',
  },
  {
    no: '02 /',
    title: 'CAD software automation',
    serviceValue: 'CAD software automation',
    description:
      'Custom tools and workflow automation for SolidWorks, Solid Edge and AutoCAD—designed around repetitive engineering tasks, company-specific rules and the way your team works.',
  },
  {
    no: '03 /',
    title: 'Measurement-based reverse engineering',
    serviceValue: 'Measurement-based reverse engineering',
    description:
      'We inspect and measure physical components, recreate their geometry in 3D CAD and prepare 2D engineering drawings. Existing drawings, samples, photographs and customer-provided scan data can support the process.',
  },
];

export const REVERSE_STEPS = [
  {
    step: '01',
    title: 'Inspect & understand',
    description: 'Review component condition, function, reference data and critical features.',
  },
  {
    step: '02',
    title: 'Measure & record',
    description: 'Capture accessible dimensions using suitable measurement instruments.',
  },
  {
    step: '03',
    title: 'Build the 3D CAD model',
    description: 'Recreate geometry and review key dimensions with the customer.',
  },
  {
    step: '04',
    title: 'Prepare 2D drawings',
    description: 'Create agreed manufacturing drawings and deliverables.',
  },
];

export const CAD_PLATFORMS = ['SolidWorks', 'Solid Edge', 'AutoCAD', 'Custom workflows'];

export const CAD_AUTOMATION_AREAS = [
  {
    label: 'Part data extraction',
    detail:
      'Extract part metadata, bounding envelopes, material specs, and structural properties directly into review tables or ERP-ready sheets.',
  },
  {
    label: 'Similar-part search',
    detail:
      'Identify geometric overlap and near-identical existing components across folders or assemblies before creating duplicate part numbers.',
  },
  {
    label: 'Engineering rule checks',
    detail:
      'Verify naming conventions, drawing title blocks, property completeness, and company-defined CAD standards prior to release.',
  },
  {
    label: 'Change impact support',
    detail:
      'Trace parent-child assembly and drawing references so engineers understand downstream impact before revising a component.',
  },
  {
    label: 'Batch workflows',
    detail:
      'Automate repetitive multi-file exports (STEP, PDF, DXF), template updates, and property synchronization across assemblies.',
  },
  {
    label: 'Custom reports',
    detail:
      'Generate structured engineering BOMs, feature summaries, and preliminary workflow reports tailored to your internal process.',
  },
];

export const ERP_STACK_TAGS = ['SQL integration', 'Python', 'Excel / CSV', 'Power BI', 'MIS reporting'];

export const ERP_FLOW_STEPS = [
  { num: '01', title: 'CONNECT', sub: 'SQL / API' },
  { num: '02', title: 'EXTRACT', sub: 'Bulk records' },
  { num: '03', title: 'PROCESS', sub: 'Python / pandas' },
  { num: '04', title: 'DELIVER', sub: 'Reports / dashboards' },
];

export const ERP_USE_CASES = [
  'Inventory analysis',
  'Purchase history',
  'Production reports',
  'Multi-ERP data',
];

export const ERP_TOOLS = [
  {
    code: 'TOOL 01 / MATERIAL CONTROL',
    title: 'Material Shortage Dashboard',
    icon: 'grid',
    description:
      'Know which production orders are at risk because of missing materials. Combine stock, BOM demand, allocations and incoming purchase orders in one actionable view.',
    dataRequired: 'Item master · BOM · stock · allocations · open POs · production orders',
    whatYouGet: 'Shortage quantity · affected orders · priority list · purchase action report',
    footerTag: 'INVENTORY + PRODUCTION',
    serviceValue: 'ERP SQL / API data integration',
  },
  {
    code: 'TOOL 02 / PURCHASE CONTROL',
    title: 'Purchase Order Pending Dashboard',
    icon: 'swap',
    description:
      'See what suppliers still need to deliver, which PO lines are overdue and where delayed material may affect production. Reduce manual follow-up across multiple ERP screens.',
    dataRequired: 'PO header and lines · receipt history · supplier master · promised dates',
    whatYouGet: 'Open PO quantity · overdue days · supplier-wise pending list · follow-up sheet',
    footerTag: 'PURCHASE + SUPPLIER FOLLOW-UP',
    serviceValue: 'Bulk ERP data extraction',
  },
  {
    code: 'TOOL 03 / INVENTORY VALUE',
    title: 'Slow-Moving & Dead Stock Analyzer',
    icon: 'clock',
    description:
      'Identify materials that have not moved for months, highlight ageing inventory and estimate the value tied up in unused stock—so teams can review, reuse or rationalise it.',
    dataRequired: 'Stock balance · material issues/consumption · last movement · item cost',
    whatYouGet: 'Ageing buckets · last-use date · stock value · slow/dead stock review list',
    footerTag: 'INVENTORY + WORKING CAPITAL',
    serviceValue: 'Python automation and custom MIS reports',
  },
  {
    code: 'TOOL 04 / CUSTOMER DELIVERY',
    title: 'Customer Order Delivery Risk Dashboard',
    icon: 'target',
    description:
      'Spot customer orders that may miss their promised dates by connecting sales demand with material availability, production progress, purchase delays and dispatch status.',
    dataRequired: 'Sales orders · due dates · stock · production status · open POs · dispatch',
    whatYouGet: 'At-risk orders · risk reason · pending quantity · action and escalation list',
    footerTag: 'SALES + PRODUCTION + PURCHASE',
    serviceValue: 'Python automation and custom MIS reports',
  },
];

export const INDUSTRIES = [
  'Packaging machinery',
  'Conveyor systems',
  'Material handling',
  'Industrial automation',
  'Machine building',
  'Manufacturing',
  'Maintenance engineering',
  'Product development',
];

export const APPROACH_STEPS = [
  {
    code: '01 / LISTEN',
    title: 'Understand',
    description: 'Discuss the machine, component or workflow issue and the outcome you need.',
  },
  {
    code: '02 / REVIEW',
    title: 'Assess',
    description: 'Review samples, drawings, files, measurements, constraints and feasibility.',
  },
  {
    code: '03 / DEFINE',
    title: 'Agree',
    description: 'Confirm scope, deliverables, assumptions, timeline and commercial terms.',
  },
  {
    code: '04 / DELIVER',
    title: 'Develop',
    description: 'Complete the agreed engineering work and review the result with you.',
  },
];

export const FAQS = [
  {
    q: 'Do you provide OEM-authorised service?',
    a: 'No. MECHVANTA is an independent engineering support initiative and is not claiming to represent or be authorised by any OEM. We assess each request and take on work only where it is technically and commercially appropriate.',
  },
  {
    q: 'Do you own a 3D scanning machine?',
    a: 'Our current reverse-engineering workflow is based on physical inspection and manual measurement using suitable instruments. We can also review customer-provided scan data. Specialist 3D scanning can be explored through an external service partner when a project requires it.',
  },
  {
    q: 'What do you need to recreate a component?',
    a: 'Ideally, a physical sample and information about its function, critical dimensions, material and application. Existing drawings, photographs or scan data can also help. The feasibility and achievable accuracy depend on the component and available references.',
  },
  {
    q: 'Which CAD platforms do you support?',
    a: 'Our automation focus is SolidWorks, Solid Edge and AutoCAD. The exact scope depends on the software edition, version, available APIs and the customer’s licensing environment.',
  },
  {
    q: 'Can you work on a small initial project?',
    a: 'Yes. A clearly defined pilot or single-component assignment can be a practical way to evaluate requirements, communication and deliverables before considering a larger engagement.',
  },
  {
    q: 'Can you extract data from any ERP system?',
    a: 'We assess each ERP individually. Integration depends on the system, hosting model, database technology, customer permissions and vendor terms. We use approved APIs, read-only SQL access, ODBC or other supported methods. We do not bypass ERP security or alter live records as part of a data-extraction engagement.',
  },
  {
    q: 'How do we start?',
    a: 'Share a short description of the problem and, where appropriate, non-confidential photographs, drawings or sample information. We can then discuss the next steps and whether the work is a suitable fit.',
  },
];

export const ENQUIRY_SERVICE_OPTIONS = [
  'OEM-independent engineering support',
  'CAD software automation',
  'Measurement-based reverse engineering',
  'ERP SQL / API data integration',
  'Bulk ERP data extraction',
  'Python automation and custom MIS reports',
  'Not sure yet – discuss my challenge',
];
