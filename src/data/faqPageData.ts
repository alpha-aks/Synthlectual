import { COMPANY_INFO, allClientNames } from "./synthlectualData";

export type FaqPageCategoryId =
  | "overview"
  | "chemistry"
  | "quality"
  | "statutory"
  | "environment"
  | "engineering";

export interface FaqPageItem {
  id: string;
  category: FaqPageCategoryId;
  question: string;
  paragraphs: string[];
  bullets?: string[];
  action?: { label: string; to: string };
}

export const FAQ_PAGE_TABS: { id: FaqPageCategoryId; label: string }[] = [
  { id: "overview", label: "Overview" },
  { id: "chemistry", label: "Chemistry & R&D" },
  { id: "quality", label: "Quality & Audits" },
  { id: "statutory", label: "MPCB, DISH & PESO" },
  { id: "environment", label: "Environment" },
  { id: "engineering", label: "Engineering" },
];

export const FAQ_PAGE_ITEMS: FaqPageItem[] = [
  // 1. Overview
  {
    id: "ov-company",
    category: "overview",
    question: "What is Synthlectual Laboratories?",
    paragraphs: [
      "Synthlectual Laboratories is a legally registered Indian MSME with offices in Pune and Thane (W), Maharashtra, operating under the principle: 'Chemistry, Statutory, Regulatory, Safety & Environment goes hand in hand.'",
      "Led by Founder & CEO Dr. Shashikant Kadam (who entered consulting in 2017 after 25+ years in API & process R&D), the organization integrates Chemistry & Technology, Quality Management & Quality Audits, Environmental Consulting, MPCB/CPCB, DISH & PESO Statutory Compliance, Safety, and Engineering Design Consulting under one roof.",
    ],
  },
  {
    id: "ov-offices",
    category: "overview",
    question: "Where are Synthlectual Laboratories' offices and how can I contact the team?",
    paragraphs: [
      `Direct Phone: ${COMPANY_INFO.phone} · Email: ${COMPANY_INFO.email}`,
    ],
    bullets: COMPANY_INFO.offices.map(
      (o) => `${o.name} (${o.contactPerson}): ${o.address}`
    ),
    action: { label: "Open AI Support & Direct Contact", to: "/support" },
  },
  {
    id: "ov-legal",
    category: "overview",
    question: "What are Synthlectual Laboratories' legal, MSME & Trademark registration details?",
    paragraphs: [
      "Synthlectual Laboratories is a registered Indian MSME entity and holds a registered Indian Trademark for SYNTHLECTUAL:",
    ],
    bullets: [
      ...COMPANY_INFO.legal.map((item) => `${item.label}: ${item.value}`),
      `Registered Trademark: ${COMPANY_INFO.trademark.wordmark} (Trade Mark No. ${COMPANY_INFO.trademark.number}, ${COMPANY_INFO.trademark.classNo}, Form RG-2 Certificate No. ${COMPANY_INFO.trademark.certificateNo}, Registered ${COMPANY_INFO.trademark.registeredDate}, Sealed ${COMPANY_INFO.trademark.sealedDate}, ${COMPANY_INFO.trademark.registry})`,
    ],
    action: { label: "View Trademark Certificate on About Us", to: "/about-us" },
  },
  {
    id: "ov-vision-mission",
    category: "overview",
    question: "What are Synthlectual Laboratories' Vision, Mission, Core Strengths, and Core Values?",
    paragraphs: [
      `Vision: ${COMPANY_INFO.vision}`,
      `Mission: ${COMPANY_INFO.mission}`,
    ],
    bullets: [
      `Core Strengths: ${COMPANY_INFO.strengths.join(", ")}`,
      `Core Values: ${COMPANY_INFO.values.join(", ")}`,
    ],
  },
  {
    id: "ov-clients",
    category: "overview",
    question: `Which pharmaceutical and chemical clients does Synthlectual serve (${allClientNames.length} clients)?`,
    paragraphs: [
      `Synthlectual Laboratories works with ${allClientNames.length} valuable clients across API manufacturing, pharma formulations, biotech, agrochemicals, and specialty chemicals:`,
      allClientNames.join(" · "),
    ],
    action: { label: "View Clients Showcase", to: "/clients" },
  },

  // 2. Chemistry & R&D
  {
    id: "ch-founder",
    category: "chemistry",
    question: "Who leads Chemistry & Process Development, and what is his background?",
    paragraphs: [
      "Chemistry & Process Development is led by Founder & CEO Dr. Shashikant Kadam (Ph.D. in Chemistry from Shivaji University, Kolhapur). He also serves as Sr. Director – MSM Process Solutions Pvt. Ltd. and Director Business Development – Entech Solutions.",
    ],
    bullets: [
      "More than 25 years in API Process Development, Scale-up, Commercialization, Technology Transfer, Troubleshooting & Cost Optimization, plus 7 years in Environmental Consulting.",
      "Previously associated with Cipla Ltd., Torrent Pharmaceuticals, Lupin Ltd., Piramal Pharma, and Sanofi India Ltd.",
      "Managed industrial projects across India, Europe, and China.",
      "Contributed to 11 process patents covering various APIs and published 16+ international research publications.",
    ],
  },
  {
    id: "ch-rd-scope",
    category: "chemistry",
    question: "What API Process R&D, Scale-up, and Technology Transfer services do you offer?",
    paragraphs: [
      "Synthlectual delivers R&D and Technology Transfer, process development, scale-up, commercialization, troubleshooting, and cost reduction for APIs, intermediates, and chemicals across global markets.",
      "Our scientific execution applies Quality by Design (QbD), Value Stream Mapping (VSM), and the Unique Stretching Experiment approach.",
    ],
  },
  {
    id: "ch-sourcing",
    category: "chemistry",
    question: "Do you support raw material sourcing and supplier qualification?",
    paragraphs: [
      "Yes. Synthlectual provides strategic sourcing and supply coordination for APIs, intermediates, and specialty chemical raw materials, backed by technical cost-reduction evaluation and third-party vendor quality audit vetting.",
    ],
  },

  // 3. Quality & Audits
  {
    id: "qa-lead",
    category: "quality",
    question: "Who heads Quality Management Systems & Quality Audits?",
    paragraphs: [
      "Quality Management Systems and Quality Audits are led by Sr. Director Mr. Rajesh Yadav, who holds an M.Sc. in Analytical Chemistry, is a Certified Lead Auditor for ISO 9001 and ISO 17025, serves as a Technical Assessor of ISO 17025:2015 for ACCB, and holds an FDA Approved Chemist certificate in Chemical & Instrumental testing.",
      "He brings over 25 years of experience in Pharma QA, QC, ADL, Team Management, Audit Management, troubleshooting, and production support.",
    ],
  },
  {
    id: "qa-standards",
    category: "quality",
    question: "Which international regulatory standards and global regions do your audits cover?",
    paragraphs: [
      "Mr. Rajesh Yadav has conducted more than 100 external audits across India, China, Italy, Europe (QP / CHMP EMA), US, Canada, Mexico, Japan (PMDA), Iran, Korea, and African countries.",
    ],
    bullets: [
      "Regulatory Frameworks: USFDA, EDQM, EUGMP, TGA, MHRA, WHO, ISO 9001, and ISO 17025.",
      "Audited Facility Types: API plants, formulation facilities, starting material vendors, intermediate suppliers, contract laboratories, and warehouses.",
      "Core QMS Capabilities: Data Integrity & traceability, Data Governance, Computer System Validation (CSV), cGMP/cGLP readiness, and Investigation/CAPA governance for OOS, Deviation, OOT, and Change Control.",
    ],
  },

  // 4. MPCB, DISH & PESO
  {
    id: "st-mpcb",
    category: "statutory",
    question: "What MPCB and CPCB pollution control services do you provide?",
    paragraphs: [
      "Our Pollution Control Board division is guided by a Senior Advisor — the senior-most retired Maharashtra Pollution Control Board (MPCB) Officer associated with Synthlectual Labs since 2026.",
      "We assist industrial clients with State Pollution Control Board (MPCB) and Central Pollution Control Board (CPCB) permissions including Consent to Establish (CTE), Consent to Operate (CTO), CCCR, and Extended Producer Responsibility (EPR) with complete clarity and timeline adherence.",
    ],
  },
  {
    id: "st-dish-peso",
    category: "statutory",
    question: "What DISH and PESO licensing and storage permissions are handled by your team?",
    paragraphs: [
      "DISH and PESO consulting is supported by Mr. Sanjay Apte (Senior Consultant, 30 years experience — 15 years professional + 15 years freelance, associated since 2021), Mr. Prashant Ghangale (Execution Expert, 10+ years experience including 5+ years directly with DISH & PESO authorities, associated since 2023), Mr. Sonal Jagtap (Liaison & Local Assistance specialist, associated since 2022), and Dr. Shashikant Kadam.",
    ],
    bullets: [
      "DISH & PESO Plan Approvals, Licensing, Amendments, and Renewals.",
      "Petroleum Product Storage Permissions for Class-A, B & C Solvents and various Gas Storages.",
      "Industry Sectors Served: API & Fine Chemicals, Agrochemicals, Dyes, Sugar & Distilleries, and Mining.",
    ],
  },
  {
    id: "st-nocs-safety",
    category: "statutory",
    question: "Which local authority NOCs and statutory safety studies under the Factories Act 1948 do you execute?",
    paragraphs: [
      "Synthlectual secures local authority clearances alongside statutory industrial safety studies:",
    ],
    bullets: [
      "Local Authority NOCs (Mr. Sonal Jagtap): Fire Department, Tree, Storm Water, Drainage, Health, MSEDCL, PWD, Gram Panchayat, Irrigation, Forest, and Highway authorities.",
      "Safety Studies (Factories Act 1948): Statutory Safety Audits, HAZOP Studies, HIRA, Chemical Compatibility Reports, Risk Assessment, and On-site & Off-site Emergency Plans.",
    ],
  },

  // 5. Environment
  {
    id: "en-team",
    category: "environment",
    question: "Who runs Synthlectual's Environmental Consulting practice?",
    paragraphs: [
      "Environmental consulting is delivered through Universe Enviro (established in 2017 under the ethos 'Growing in the Soil and giving back to Soil'), founded by Sr. Director Dr. Adhikrao Yewale (M.Sc. Envi. Sc., Ph.D., QCI Accredited EIA Coordinator with 20 years of experience).",
      "Dr. Yewale leads a 9-member unit consisting of 4 full-time technical staff — Pranoti (M.Sc. Envi. Sc.), Prajakta (BE. Chem.), Pooja Gore (M.Sc. Envi. Sc.), and Pallavi Shinde (BE. Chem.) — 3 Field Area Experts (FAE), and 2 management leaders.",
    ],
  },
  {
    id: "en-clearances",
    category: "environment",
    question: "Which sectors and clearances are covered under Environmental Consulting?",
    paragraphs: [
      "Synthlectual and Universe Enviro execute Environmental Clearance (EC), NIPL, EPR, Rule-9 (HW & Other waste), CGWA permissions, and Forest Distance Certificates.",
    ],
    bullets: [
      "Covered Sectors: API-Pharma, Agro-Chem, Dyes & Intermediates, Fine & Specialty Chemicals, Sugar/Distillery/Co-gen, Thermal Power, and Mining/Road/Building Construction.",
      "ETP & STP Solutions: Turnkey Effluent Treatment Plant (ETP) and Sewage Treatment Plant (STP) schemes using modern treatment technologies.",
      "Consent Work: Consent to Establish (CTE) and Consent to Operate (CTO).",
    ],
  },
  {
    id: "en-carbon-water",
    category: "environment",
    question: "Do you conduct Energy Audits, Carbon Accounting, Water Footprint, and LCA studies?",
    paragraphs: [
      "Yes. Universe Enviro performs Comprehensive Energy Audits (ASHRAE Standard), Water Balancing & HVAC Optimization, Rainwater Harvesting & Green Belt planning, Corporate Carbon Accounting (ISO 14064), Life Cycle Assessment (LCA), Water Footprint Reports, and Carbon Footprint Reports.",
    ],
  },

  // 6. Engineering
  {
    id: "eg-experts",
    category: "engineering",
    question: "Who are the principal experts in your Engineering Design Consulting division (Entech Solutions)?",
    paragraphs: [
      "Synthlectual partners closely with Entech Solutions and 5 key multidisciplinary engineering experts:",
    ],
    bullets: [
      "Mr. Vijay Kolhekar (BE Mechanical, 30 Years — Projects Dept.): Mechanical, HVAC, utility design, construction support, procurement, installation, testing & validation.",
      "Mr. Hitendra Chaudhari (Chemical Engineer from ICT, 33 Years — Technology Dept.): R&D, process development, technology transfer, cost reduction, and plant design for greenfield expansions.",
      "Mr. Pravin Nawale (BE Mechanical, 15 Years — Sales & Marketing): Pharma, chemical & biotech HVAC, utility & layout design, procurement, installation, testing, commissioning, equipment validation & project execution.",
      "Mr. Raju Patil (BE Electrical — Electrical Dept.): Industrial electrical consultancy, electrical systems design, implementation & execution.",
      "Mr. Ravindra Kulaye (Architect from JJ College of Architecture, 15 Years): Concept designs, statutory drawings, construction drawings, estimation, BOQs & industrial project execution.",
    ],
  },
  {
    id: "eg-scope",
    category: "engineering",
    question: "What turnkey engineering, cleanroom, and process equipment capabilities are executed on-site?",
    paragraphs: [
      "Entech Solutions delivers complete greenfield and brownfield engineering execution backed by real-time site delivery:",
    ],
    bullets: [
      "Greenfield Facility Masterplanning: Industrial campus layouts, statutory drawings, BOQs, ETP/STP integration, and construction supervision.",
      "3D Reactor Layout & Process Piping Engineering: 3D CAD reactor skid modeling, stainless steel manifolds, and utility header routing.",
      "Clean Room Design & HVAC Validation: ISO-classified cleanroom architecture, modular doors, epoxy flooring, pressure cascades, and HVAC utility integration.",
      "Process Instrumentation & Utility Automation: Automated control valves, PLC/SCADA instrumentation, and validation across API and specialty chemical lines.",
      "Process Equipment Design & Fabrication: Mechanical sizing, procurement, installation, testing, commissioning, and validation.",
    ],
  },
];
