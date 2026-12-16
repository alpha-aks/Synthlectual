import heroLabImg from "../assets/hero-lab.jpg";
import siteMasterplanImg from "../assets/sites/site-masterplan.jpg";
import siteReactorsImg from "../assets/sites/site-reactors.jpg";
import siteCleanroomImg from "../assets/sites/site-cleanroom.jpg";
import siteInstrumentationImg from "../assets/sites/site-instrumentation.jpg";
import envSoilCycleImg from "../assets/sites/env-soil-cycle.jpg";
import { services } from "./synthlectualData";

export interface ServiceSubTab {
  id: string;
  label: string;
  heading: string;
  paragraphs: string[];
  bullets: string[];
  visualImage: string;
  visualAlt: string;
  accentNote: string;
}

export interface ServiceDetailContent {
  id: string;
  heroKicker: string;
  heroTitle: string;
  bannerLead: string;
  bannerHighlight: string;
  bannerSummary: string;
  leadExpert: string;
  tabs: ServiceSubTab[];
}

export const SERVICE_DETAILS: Record<string, ServiceDetailContent> = {
  "quality-regulatory": {
    id: "quality-regulatory",
    heroKicker: "Compliance",
    heroTitle: "Quality & Regulatory",
    bannerLead: "Total Quality & Regulatory Compliance.",
    bannerHighlight: "Audit-ready across global markets.",
    bannerSummary:
      "Led by Sr. Director Mr. Rajesh Yadav (M.Sc. Analytical Chemistry, 25+ years Pharma QA/QC/ADL & Certified Lead Auditor for ISO 9001 & ISO 17025), Synthlectual builds resilient Quality Management Systems, data integrity frameworks, and cGMP/cGLP compliance tailored for international inspections.",
    leadExpert: "Mr. Rajesh Yadav · Sr. Director (25+ Yrs · ACCB Technical Assessor & FDA Approved Chemist)",
    tabs: [
      {
        id: "qms",
        label: "QMS Implementation",
        heading: "Structured, Defensible Quality Management Systems",
        paragraphs: [
          "Comprehensive design, remediation, and troubleshooting of Quality Management Systems across API manufacturing, formulation facilities, contract testing laboratories, and warehouses.",
          "Hands-on QA, QC, and Analytical Development Laboratory (ADL) alignment supporting production and compliance stability.",
        ],
        bullets: [
          "cGMP & cGLP system setup and gap remediation",
          "SOP lifecycle harmonization and documentation traceability",
          "Production & analytical laboratory quality governance",
        ],
        visualImage: siteCleanroomImg,
        visualAlt: "Cleanroom quality management environment",
        accentNote: "USFDA · EDQM · EUGMP · TGA · MHRA · WHO",
      },
      {
        id: "data-integrity",
        label: "Data Integrity & CSV",
        heading: "Data Governance & Computer System Validation",
        paragraphs: [
          "End-to-end Data Integrity reviews, electronic record traceability assessments, and Computer System Validation (CSV) support across analytical and manufacturing systems.",
        ],
        bullets: [
          "Data Integrity & audit trail traceability reviews",
          "Enterprise Data Governance frameworks",
          "Computer System Validation (CSV) lifecycle support",
        ],
        visualImage: siteInstrumentationImg,
        visualAlt: "Automated process instrumentation and data traceability",
        accentNote: "ISO 9001 & ISO 17025:2015",
      },
      {
        id: "capa",
        label: "OOS, Deviation & CAPA",
        heading: "Root Cause Investigations & CAPA Governance",
        paragraphs: [
          "Scientifically sound handling of laboratory and manufacturing quality events to prevent repeat observations during customer and health-authority inspections.",
        ],
        bullets: [
          "Out-of-Specification (OOS) & Out-of-Trend (OOT) investigations",
          "Deviation closure and Change Control evaluations",
          "Effective CAPA implementation & effectiveness verification",
        ],
        visualImage: heroLabImg,
        visualAlt: "Analytical and chemical investigation laboratory",
        accentNote: "25+ Years Pharma QA & QC Leadership",
      },
      {
        id: "global-readiness",
        label: "Inspection Readiness",
        heading: "Preparedness for USFDA, EDQM, EUGMP & WHO Audits",
        paragraphs: [
          "Backed by Technical Assessor expertise for ACCB (ISO 17025:2015), CHMP (EMA committee) auditing background, and FDA Approved Chemist credentials in Chemical & Instrumental testing.",
        ],
        bullets: [
          "Mock inspections aligned with USFDA, EDQM, EUGMP, TGA, MHRA & WHO",
          "Regulatory response strategy & observation closure",
          "ISO 9001 & ISO 17025 certification and surveillance readiness",
        ],
        visualImage: siteCleanroomImg,
        visualAlt: "Inspection-ready manufacturing facility",
        accentNote: "ACCB Technical Assessor · FDA Approved Chemist",
      },
    ],
  },

  "third-party-audits": {
    id: "third-party-audits",
    heroKicker: "Global Assurance",
    heroTitle: "Third Party Audits",
    bannerLead: "Independent Third-Party Quality Audits.",
    bannerHighlight: "100+ external audits across 5 continents.",
    bannerSummary:
      "Synthlectual executes independent regulatory, customer, and supplier quality audits globally for API plants, formulation sites, starting material manufacturers, intermediates, contract testing laboratories, and GMP warehouses.",
    leadExpert: "Mr. Rajesh Yadav · Certified Lead Auditor (ISO 9001 & ISO 17025) · CHMP (EMA) Auditor",
    tabs: [
      {
        id: "global-footprint",
        label: "Global Regions",
        heading: "100+ External Audits Across International Supply Chains",
        paragraphs: [
          "Direct on-site auditing across diverse regulatory jurisdictions and manufacturing cultures worldwide.",
        ],
        bullets: [
          "Asia-Pacific & Middle East: India, China, Japan (PMDA), Korea & Iran",
          "Europe: Italy & European Union (QP / CHMP EMA audits)",
          "Americas & Africa: US, Canada, Mexico & African countries",
        ],
        visualImage: heroLabImg,
        visualAlt: "Global pharmaceutical audit laboratory inspection",
        accentNote: "100+ Global External Audits",
      },
      {
        id: "facility-scope",
        label: "Audited Facilities",
        heading: "End-to-End Supply Chain Qualification",
        paragraphs: [
          "Objective GMP/GLP compliance evaluations across every link in pharmaceutical and specialty chemical manufacturing.",
        ],
        bullets: [
          "Active Pharmaceutical Ingredient (API) & Intermediate plants",
          "Finished Dosage Formulation sites & Starting Material vendors",
          "Contract Analytical Testing Laboratories & GMP Warehouses",
        ],
        visualImage: siteCleanroomImg,
        visualAlt: "API and cleanroom manufacturing inspection",
        accentNote: "APIs · Formulations · Contract Labs · Warehouses",
      },
      {
        id: "regulatory-standards",
        label: "Standards Covered",
        heading: "Benchmarked Against Leading Regulatory Authorities",
        paragraphs: [
          "Audit checklists and deficiency classifications mapped directly to target export market expectations.",
        ],
        bullets: [
          "USFDA, EDQM, EUGMP (QP/EMA) & MHRA compliance benchmarks",
          "TGA (Australia), WHO & PMDA (Japan) alignment",
          "ISO 9001 & ISO 17025:2015 (ACCB Technical Assessor scope)",
        ],
        visualImage: siteInstrumentationImg,
        visualAlt: "Instrumentation and calibration compliance audit",
        accentNote: "USFDA · EDQM · EUGMP · TGA · MHRA · WHO",
      },
    ],
  },

  "mpcb-cpcb": {
    id: "mpcb-cpcb",
    heroKicker: "Pollution Control",
    heroTitle: "MPCB & CPCB",
    bannerLead: "State & Central Pollution Control Permissions.",
    bannerHighlight: "Guided by a Senior Retired MPCB Officer.",
    bannerSummary:
      "Associated with Synthlectual Labs since 2026, our Senior Advisor (senior-most retired Maharashtra Pollution Control Board Officer) guides industrial clients through MPCB and CPCB permissions—including CTE, CTO, CCCR & EPR—with complete clarity and timeline adherence.",
    leadExpert: "Retd. MPCB Officer · Senior Advisor (Associated since 2026) & Environmental Division",
    tabs: [
      {
        id: "cte-cto",
        label: "CTE & CTO Permissions",
        heading: "Consent to Establish & Consent to Operate",
        paragraphs: [
          "End-to-end dossier preparation, technical scrutiny, and board liaison for greenfield consents, expansions, and renewals under MPCB & CPCB guidelines.",
        ],
        bullets: [
          "Consent to Establish (CTE) for new units and capacity expansions",
          "Consent to Operate (CTO) & periodic consent renewals",
          "Clear timeline adherence backed by senior retired MPCB advisory",
        ],
        visualImage: envSoilCycleImg,
        visualAlt: "Closed-loop environmental and soil sustainability diagram",
        accentNote: "MPCB · CPCB · CTE · CTO",
      },
      {
        id: "cccr-epr",
        label: "CCCR & EPR",
        heading: "CCCR & Extended Producer Responsibility Compliance",
        paragraphs: [
          "Structured statutory support for Central Pollution Control Board (CPCB) & MPCB Extended Producer Responsibility (EPR) and CCCR obligations.",
        ],
        bullets: [
          "CCCR regulatory filings and documentation clarity",
          "EPR portal registrations, targets, and annual compliance",
          "Rule-9 hazardous & other waste authorization coordination",
        ],
        visualImage: siteMasterplanImg,
        visualAlt: "Industrial facility regulatory masterplan",
        accentNote: "CCCR · EPR · Rule-9 Waste Governance",
      },
      {
        id: "integrated-clearance",
        label: "Integrated Clearance",
        heading: "Seamless Alignment With EC, ETP/STP & DISH/PESO",
        paragraphs: [
          "Because Synthlectual houses environmental consulting (Universe Enviro) and statutory liaison under one roof, MPCB/CPCB filings stay aligned with Environmental Clearance, ETP/STP schemes, and factory plans.",
        ],
        bullets: [
          "Aligned with Environmental Clearance (EC) & NIPL workflows",
          "Integrated with turnkey ETP & STP schemes and water balancing",
          "Coordinated with DISH & PESO facility layouts",
        ],
        visualImage: siteInstrumentationImg,
        visualAlt: "Effluent and process utility instrumentation",
        accentNote: "One-Roof Statutory & Environmental Coordination",
      },
    ],
  },

  "dish-peso-approval": {
    id: "dish-peso-approval",
    heroKicker: "Statutory Liaison",
    heroTitle: "DISH & PESO Approval / License",
    bannerLead: "Industrial Plan Approvals & Solvent Storage Licensing.",
    bannerHighlight: "30+ years of direct authority liaison.",
    bannerSummary:
      "Our dedicated DISH & PESO team—Mr. Sanjay Apte (30 yrs), Mr. Prashant Ghangale (10+ yrs, 5+ directly with authorities), Mr. Sonal Jagtap (since 2022), and Dr. Shashikant Kadam—executes plan approvals, PESO Class-A/B/C storage licenses, amendments, renewals, and local authority NOCs.",
    leadExpert: "Sanjay Apte (30 Yrs) · Prashant Ghangale (10+ Yrs) · Sonal Jagtap · Dr. Shashikant Kadam",
    tabs: [
      {
        id: "dish-plans",
        label: "DISH Plan & License",
        heading: "DISH Factory Plan Approval, Amendments & Renewals",
        paragraphs: [
          "Technical preparation of statutory factory layouts, safety safeguards, and authority representation with the Directorate of Industrial Safety & Health (DISH).",
        ],
        bullets: [
          "Greenfield & expansion Factory Plan Approvals under DISH",
          "Factory license issuance, amendments, and periodic renewals",
          "Guidance on statutory safe practices across API, fine chem, agro, dyes, sugar/distillery & mining",
        ],
        visualImage: siteMasterplanImg,
        visualAlt: "Factory masterplan for DISH approval",
        accentNote: "DISH Plan Approval · License · Renewal",
      },
      {
        id: "peso-storage",
        label: "PESO Solvent & Gas",
        heading: "PESO Petroleum & Class-A, B & C Storage Licensing",
        paragraphs: [
          "Turnkey execution for Petroleum and Explosives Safety Organisation (PESO) prior approvals, tank/barrel storage layouts, and final licenses.",
        ],
        bullets: [
          "Class-A, Class-B & Class-C petroleum/solvent storage licenses",
          "Industrial gas storage permissions and PESO amendments",
          "Execution support led by specialists experienced directly with PESO authorities",
        ],
        visualImage: siteReactorsImg,
        visualAlt: "Chemical plant reactor and solvent handling skids",
        accentNote: "Class-A, B & C Solvents · Gas Storages",
      },
      {
        id: "local-nocs",
        label: "Local Authority NOCs",
        heading: "Comprehensive Local & Municipal NOC Execution",
        paragraphs: [
          "Single-window coordination across state and municipal agencies required prior to commissioning.",
        ],
        bullets: [
          "Fire Department NOC, Health NOC & MSEDCL permissions",
          "Tree, Storm Water, Drainage & Irrigation department NOCs",
          "PWD, Gram Panchayat, Forest & Highway authority clearances",
        ],
        visualImage: siteMasterplanImg,
        visualAlt: "Industrial campus setbacks and statutory site plan",
        accentNote: "12+ Local Authority NOCs Covered",
      },
    ],
  },

  "environmental-consulting": {
    id: "environmental-consulting",
    heroKicker: "Sustainability",
    heroTitle: "Environmental Consulting",
    bannerLead: "EIA, Clearances, ETP/STP & Carbon Studies.",
    bannerHighlight: "Delivered by Universe Enviro ('From Soil To Soil').",
    bannerSummary:
      "Founded in 2017 by Sr. Director Dr. Adhikrao Yewale (Ph.D., QCI Accredited EIA Coordinator with 20 years experience), Universe Enviro brings a 9-member unit—including BE Chemical & M.Sc. Env. Science specialists and 3 Field Area Experts—delivering Environmental Clearances, ETP/STP, ISO 14064 carbon accounting, and LCA.",
    leadExpert: "Dr. Adhikrao Yewale, Ph.D. · QCI Accredited EIA Coordinator (20 Yrs · 9-Member Team)",
    tabs: [
      {
        id: "ec-sectors",
        label: "EC & Clearances",
        heading: "Environmental Clearance (EC), NIPL, CGWA & Rule-9",
        paragraphs: [
          "Complete EIA documentation and regulatory approvals across high-compliance manufacturing and infrastructure sectors.",
        ],
        bullets: [
          "Sectors: API-Pharma, Agro-Chem, Dyes & Intermediates, Fine & Specialty Chem, Sugar/Distillery/Co-gen, Thermal Power & Mining/Road/Building",
          "Environmental Clearance (EC), NIPL & Forest Distance Certificates",
          "Consent Work (CTE/CTO), Rule-9 (HW & other waste) & CGWA permissions",
        ],
        visualImage: envSoilCycleImg,
        visualAlt: "From Soil To Soil environmental lifecycle model",
        accentNote: "QCI Accredited EIA Coordinator · EC · NIPL · Rule-9",
      },
      {
        id: "etp-stp",
        label: "ETP & STP Design",
        heading: "Turnkey Effluent & Sewage Treatment Systems",
        paragraphs: [
          "Custom engineering schemes and sustainable closed-loop treatment tailored by environmental scientists and BE Chemical engineers.",
        ],
        bullets: [
          "ETP (Effluent Treatment Plant) scheme & turnkey engineering design",
          "STP (Sewage Treatment Plant) with latest biological/membrane technologies",
          "Rainwater Harvesting, Water Balancing & Green Belt development",
        ],
        visualImage: siteInstrumentationImg,
        visualAlt: "Process water & effluent instrumentation lines",
        accentNote: "Turnkey ETP & STP · Water Balancing",
      },
      {
        id: "carbon-lca",
        label: "Carbon, Water & ASHRAE",
        heading: "ISO 14064, LCA & ASHRAE Comprehensive Energy Audits",
        paragraphs: [
          "Quantitative sustainability audits helping enterprises measure emissions, cut energy consumption, and satisfy global ESG buyers.",
        ],
        bullets: [
          "Corporate Carbon Accounting (ISO 14064) & Carbon Footprint Reports",
          "Life Cycle Assessment (LCA) & Water Footprint studies",
          "Comprehensive Energy Audits (ASHRAE Standard) & HVAC Optimization",
        ],
        visualImage: envSoilCycleImg,
        visualAlt: "Circular bio-resource and sustainability model",
        accentNote: "ISO 14064 · LCA · ASHRAE Energy Audits",
      },
    ],
  },

  "tech-transfer": {
    id: "tech-transfer",
    heroKicker: "Process Chemistry",
    heroTitle: "R&D & Technology Transfer",
    bannerLead: "API Process Development, Scale-Up & Cost Reduction.",
    bannerHighlight: "11 process patents · 16+ international publications.",
    bannerSummary:
      "Led by Founder & CEO Dr. Shashikant Kadam (Ph.D. Chemistry, 25+ years experience across Cipla, Torrent, Lupin, Piramal & Sanofi) and ICT Chemical Engineer Mr. Hitendra Chaudhari (33 yrs), we transform bench synthesis into robust commercial manufacturing using QbD, VSM, and the Unique Stretching Experiment.",
    leadExpert: "Dr. Shashikant Kadam, Ph.D. (25+ Yrs · 11 Patents) & Mr. Hitendra Chaudhari (ICT, 33 Yrs)",
    tabs: [
      {
        id: "process-rd",
        label: "Process Development",
        heading: "Route Optimization & Cost Reduction for APIs & Intermediates",
        paragraphs: [
          "Deep synthetic chemistry expertise targeting yield improvement, impurity profiling, solvent recovery, and route cost competitiveness.",
        ],
        bullets: [
          "25+ years hands-on experience across APIs, Intermediates & Specialty Chemicals",
          "11 API process patents & 16+ international research publications",
          "Quality by Design (QbD) & Unique Stretching Experiment methodology",
        ],
        visualImage: heroLabImg,
        visualAlt: "API process chemistry research laboratory",
        accentNote: "11 Patents · QbD & Unique Stretching Experiment",
      },
      {
        id: "scale-up",
        label: "Scale-Up & Tech Transfer",
        heading: "Seamless Lab-to-Plant Commercialization Globally",
        paragraphs: [
          "Proven track record executing cross-border technology transfers and resolving critical scale-up bottlenecks across India, Europe, and China.",
        ],
        bullets: [
          "Kilogram lab to commercial plant batch scale-up & validation",
          "Value Stream Mapping (VSM) & process troubleshooting",
          "Cross-site projects executed across India, Europe & China",
        ],
        visualImage: siteReactorsImg,
        visualAlt: "3D chemical reactor skid and scale-up piping",
        accentNote: "India · Europe · China Tech Transfer",
      },
    ],
  },

  sourcing: {
    id: "sourcing",
    heroKicker: "Supply Chain",
    heroTitle: "Sourcing",
    bannerLead: "Strategic Raw Materials Sourcing & Supply.",
    bannerHighlight: "Vetted by regulatory & process chemistry experts.",
    bannerSummary:
      "Synthlectual combines technical raw material qualification with on-site vendor quality auditing so API and specialty chemical manufacturers secure cost-effective, compliant supply chains.",
    leadExpert: "Chemistry R&D (Dr. Kadam) & Global Audit Team (Mr. Rajesh Yadav)",
    tabs: [
      {
        id: "raw-materials",
        label: "Raw Material Sourcing",
        heading: "Qualified APIs, Intermediates & Specialty Chemicals",
        paragraphs: [
          "Identification and qualification of reliable alternative vendors for starting materials, advanced intermediates, and specialty reagents.",
        ],
        bullets: [
          "Technical specification & impurity-profile alignment",
          "Cost reduction aligned with alternative synthetic routes",
          "Domestic and international vendor sourcing support",
        ],
        visualImage: siteInstrumentationImg,
        visualAlt: "Specialty chemical supply and plant handling",
        accentNote: "APIs · Intermediates · Starting Materials",
      },
      {
        id: "vendor-vetting",
        label: "Vendor Quality Vetting",
        heading: "Integrated Third-Party Audit Assurance",
        paragraphs: [
          "Every critical vendor can be independently audited by our global quality assurance team prior to commercial dependency.",
        ],
        bullets: [
          "On-site vendor qualification audits across India, China & global hubs",
          "Data integrity & change-control verification at supplier facilities",
        ],
        visualImage: heroLabImg,
        visualAlt: "Raw material quality testing and vetting",
        accentNote: "Integrated Vendor Quality Audits",
      },
    ],
  },

  "factory-act-audits": {
    id: "factory-act-audits",
    heroKicker: "Industrial Safety",
    heroTitle: "Audits under Factory's Act-1948",
    bannerLead: "Comprehensive Statutory Safety & Process Risk Studies.",
    bannerHighlight: "HAZOP · HIRA · Chemical Compatibility · Emergency Plans.",
    bannerSummary:
      "Executed by qualified safety auditors alongside Mr. Prashant Ghangale (10+ yrs DISH/PESO), Mr. Sanjay Apte (30 yrs), and Universe Enviro technical staff, keeping chemical and pharma factories safe and statutory compliant under the Factories Act 1948.",
    leadExpert: "Mr. Prashant Ghangale · Mr. Sanjay Apte · Universe Enviro Safety Unit",
    tabs: [
      {
        id: "hazop-hira",
        label: "HAZOP & HIRA",
        heading: "Structured Hazard & Operability Studies",
        paragraphs: [
          "Node-by-node reaction hazard review and occupational risk matrices for chemical reactors, solvent farms, and utilities.",
        ],
        bullets: [
          "HAZOP (Hazard & Operability) studies on P&IDs and batch processes",
          "HIRA (Hazard Identification & Risk Assessment) across plant zones",
          "Chemical Compatibility Reports for raw material & waste storage",
        ],
        visualImage: siteReactorsImg,
        visualAlt: "Chemical reactor process piping evaluated for HAZOP",
        accentNote: "HAZOP · HIRA · Chemical Compatibility",
      },
      {
        id: "safety-audits",
        label: "Safety & Emergency Plans",
        heading: "Factories Act 1948 Safety Audits & Emergency Planning",
        paragraphs: [
          "Independent statutory audits and emergency preparedness plans required by state factory directorates.",
        ],
        bullets: [
          "Statutory Safety Audits under the Factories Act 1948",
          "On-site & Off-site Emergency Plans and quantitative Risk Assessments",
          "DISH & PESO corrective compliance closure",
        ],
        visualImage: siteMasterplanImg,
        visualAlt: "Industrial safety setbacks and site masterplan",
        accentNote: "Factories Act 1948 · On-site & Off-site Plans",
      },
    ],
  },

  "engineering-design": {
    id: "engineering-design",
    heroKicker: "Turnkey Plants",
    heroTitle: "Engineering Design",
    bannerLead: "Multidisciplinary Greenfield & Process Plant Engineering.",
    bannerHighlight: "Delivered with Entech Solutions (up to 33 yrs expertise).",
    bannerSummary:
      "Five principal engineering specialists—Mr. Vijay Kolhekar (30 yrs Mechanical/HVAC), Mr. Hitendra Chaudhari (33 yrs ICT Chemical Eng.), Mr. Pravin Nawale (15 yrs Pharma/Biotech HVAC), Mr. Raju Patil (BE Electrical), and Mr. Ravindra Kulaye (15 yrs JJ College Architect)—deliver complete greenfield and brownfield plant execution.",
    leadExpert: "Entech Solutions · Kolhekar · Chaudhari · Nawale · Patil · Kulaye",
    tabs: [
      {
        id: "chem-process",
        label: "Process & 3D Reactors",
        heading: "Chemical Engineering, 3D Reactor Layouts & Process Equipment",
        paragraphs: [
          "Led by ICT Chemical Engineer Mr. Hitendra Chaudhari (33 years experience), converting process flowsheets into reliable plant designs and fabricated process skids.",
        ],
        bullets: [
          "3D CAD reactor skid modeling & stainless steel process piping",
          "Process equipment design, fabrication, procurement & validation",
          "Greenfield expansion design, cost reduction & utility headers",
        ],
        visualImage: siteReactorsImg,
        visualAlt: "3D Reactor Layout and process piping engineered by Entech Solutions",
        accentNote: "ICT Chemical Eng. (33 Yrs) · 3D Reactor CAD",
      },
      {
        id: "hvac-cleanroom",
        label: "Clean Rooms & HVAC",
        heading: "ISO Clean Rooms, HVAC & Biotech Utility Validation",
        paragraphs: [
          "Led by Mr. Vijay Kolhekar (30 yrs) and Mr. Pravin Nawale (15 yrs) across pharmaceutical, chemical, and biotech facilities.",
        ],
        bullets: [
          "ISO-classified Clean Room architecture, modular doors & epoxy flooring",
          "Pressure cascades, HVAC optimization & chilled/utility water systems",
          "Installation, testing, commissioning & cGMP qualification",
        ],
        visualImage: siteCleanroomImg,
        visualAlt: "ISO-classified modular clean room by Entech Solutions",
        accentNote: "BE Mechanical (30 Yrs & 15 Yrs Leads)",
      },
      {
        id: "automation-elec",
        label: "Automation & Electrical",
        heading: "Process Instrumentation, SCADA & Industrial Electrical",
        paragraphs: [
          "Seamless integration of automated control loops and industrial power distribution with Mr. Raju Patil (BE Electrical).",
        ],
        bullets: [
          "PLC/SCADA automation & control valve instrumentation",
          "Industrial electrical systems consultancy, distribution & execution",
          "Full loop testing, commissioning & operational handover",
        ],
        visualImage: siteInstrumentationImg,
        visualAlt: "Automated process instrumentation and stainless steel manifolds",
        accentNote: "PLC/SCADA · Instrumentation · Electrical",
      },
      {
        id: "architecture-boq",
        label: "Architecture & BOQs",
        heading: "Greenfield Masterplanning, Statutory Drawings & BOQs",
        paragraphs: [
          "Led by Mr. Ravindra Kulaye (Architect from JJ College of Architecture, 15 yrs) covering industrial, institutional, and commercial projects.",
        ],
        bullets: [
          "Greenfield industrial campus concept designs & masterplanning",
          "Statutory approval drawings (DISH/PESO/local) & construction drawings",
          "Complete project estimation, Bills of Quantities (BOQs) & site execution",
        ],
        visualImage: siteMasterplanImg,
        visualAlt: "Greenfield facility masterplan and architectural layout",
        accentNote: "JJ College of Architecture · 15 Yrs Experience",
      },
    ],
  },
};

export function getServiceDetail(serviceId: string): ServiceDetailContent {
  return SERVICE_DETAILS[serviceId] ?? SERVICE_DETAILS[services[0].id];
}
