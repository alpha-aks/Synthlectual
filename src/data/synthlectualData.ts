import heroLabImg from "../assets/hero-lab.jpg";
import synthlectualLogo from "../assets/synthlectual-logo-light.png";

// Founder & Associates portraits (extracted from Synthlectual Laboratories deck)
import kadamImg from "../assets/team/shashikant-kadam.jpg";
import yadavImg from "../assets/team/rajesh-yadav.jpg";
import apteImg from "../assets/team/sanjay-apte.jpg";
import ghangaleImg from "../assets/team/prashant-ghangale.jpg";
import yewaleImg from "../assets/team/satish-yewale.jpg";
import kolhekarImg from "../assets/team/vijay-kolhekar.jpg";
import chaudhariImg from "../assets/team/hitendra-chaudhari.jpg";
import nawaleImg from "../assets/team/pravin-nawale.jpg";
import patilImg from "../assets/team/raju-patil.jpg";
import kulayeImg from "../assets/team/ravindra-kulaye.jpg";

// Executed Sites & Environmental Lifecycle visuals
import siteMasterplanImg from "../assets/sites/site-masterplan.jpg";
import siteReactorsImg from "../assets/sites/site-reactors.jpg";
import siteCleanroomImg from "../assets/sites/site-cleanroom.jpg";
import siteInstrumentationImg from "../assets/sites/site-instrumentation.jpg";
import envSoilCycleImg from "../assets/sites/env-soil-cycle.jpg";

// Client Logos
import piramalLogo from "../assets/clients/piramal.jpg";
import polypeptideLogo from "../assets/clients/polypeptide.png";
import arabApiLogo from "../assets/clients/arab-api.jpg";
import balajiLogo from "../assets/clients/balaji.jpg";
import olonLogo from "../assets/clients/olon.jpg";
import dkBiopharmaLogo from "../assets/clients/dk-biopharma.jpg";
import sagittaLogo from "../assets/clients/sagitta.png";
import ecogreenLogo from "../assets/clients/ecogreen.png";
import dkPharmachemLogo from "../assets/clients/dk-pharmachem.png";
import galaxyLogo from "../assets/clients/galaxy.png";
import soujanyaLogo from "../assets/clients/soujanya.png";
import viswaLogo from "../assets/clients/viswa.png";

export interface ServiceItem {
  id: string;
  category: string;
  title: string;
  subtitle: string;
  description: string;
  scope: { label: string; detail: string }[];
  image: string;
}

export interface AssociateProfile {
  name: string;
  role: string;
  department: string;
  experience: string;
  photo: string;
  highlights: string[];
}

export interface AssociateDivision {
  id: string;
  division: string;
  leadSummary: string;
  experienceTag: string;
  focus: string;
  summaryNote: string;
  associates: AssociateProfile[];
  staffRoster?: string[];
  serviceBullets?: string[];
  diagram?: { src: string; caption: string };
  siteGallery?: { title: string; image: string }[];
}

export interface ClientItem {
  name: string;
  logo: string;
  gridClass: string;
}

export interface ExecutedProject {
  id: string;
  title: string;
  tag: string;
  category: string;
  summary: string;
  image: string;
}

export interface FaqItem {
  question: string;
  paragraphs: string[];
  link?: { label: string; href: string };
}

export type FaqCategory = "overview" | "quality" | "environment" | "engineering";

export interface Pillar {
  key: "rd" | "mfg" | "com";
  number: string;
  label: string;
  keyword: string;
  detail: string;
}

export interface MetricItem {
  value: string;
  label: string;
}

export const ASSETS = {
  logo: synthlectualLogo,
  heroBg: heroLabImg,
  labPhoto: siteCleanroomImg,
  contactBg: siteInstrumentationImg,
};

export const COMPANY_INFO = {
  name: "Synthlectual Laboratories",
  tagline: "Chemistry, Statutory, Regulatory, Safety & Environment goes hand in hand",
  address: "Pune, Maharashtra, India, 411041",
  phone: "+91 85111 20808",
  emails: [
    { label: "General & Consulting", address: "synthlectual@gmail.com" },
    { label: "Founder & CEO", address: "ceo@synthlectual.com" },
    { label: "Quality & Regulatory Audits", address: "quality@synthlectual.com" },
    { label: "DISH & PESO Compliance", address: "peso@synthlectual.com" },
    { label: "Environmental Consulting", address: "environmental@synthlectual.com" },
  ],
  legal: [
    { label: "Reg. Name", value: "Synthlectual Laboratories" },
    { label: "GST No.", value: "27ABQPK5020K1ZG" },
    { label: "UDYAM REG. No.", value: "UDYAM-MH-26-0826414" },
    { label: "Category", value: "Indian MSME" },
    { label: "Enrolment Certificate No.", value: "99495013730P" },
    { label: "Reg. Certificate / Receipt No.", value: "2531000319616634" },
  ],
  vision:
    'To solve The Mystery of "Chemistry, Environmental & Regulatory Complications" through a strong knowledge of Chemical Processes, The Best Environmental Impact Assessment Model, Regulatory Expertise, Safety Practices, & Engineering Designs for reducing the damage to environment, human being, & economy ensuring the growth industrial sector.',
  mission:
    "To empower the manufacturing industry sector by offering services such as Chemical Technologies, Quality Management Audit Support, DISH & PESO Approval, Environmental Clearance, State Pollution Control support, Effluent Treatment Techniques, Engineering and improve the ways of working through continuous optimization.",
  strengths: [
    "Skilled Team",
    "Efficient processes",
    "Clear Strategic plan",
    "Adaptability",
    "Client's feedback",
    "Employee feedback",
  ],
  values: [
    "Agility",
    "Integrity",
    "Honesty",
    "Trust",
    "Simplicity",
    "Innovativeness",
    "Customer centricity",
    "Sustainability",
    "Teamwork",
  ],
};

export const pillars: Pillar[] = [
  {
    key: "rd",
    number: "01",
    label: "Chemistry & Technology",
    keyword: "chemistry",
    detail:
      "API Process Development, Scale-up, Commercialization, Technology Transfer, Cost Optimization, Raw Material Sourcing, and 11 process patents backed by QbD & VSM.",
  },
  {
    key: "mfg",
    number: "02",
    label: "Quality, Statutory & Environment",
    keyword: "compliance",
    detail:
      "Global cGMP/ISO 9001/17025 Quality Audits (USFDA, EDQM, EUGMP, TGA, MHRA, WHO), DISH & PESO Approvals, Environmental Clearance, ETP/STP, LCA & Carbon/Water Footprint.",
  },
  {
    key: "com",
    number: "03",
    label: "Engineering Consulting",
    keyword: "engineering",
    detail:
      "HVAC, MEP, Clean Room Design, Process Instrumentation, Automation, Electrical Systems, Architecture, and Turnkey Greenfield Projects with Entech Solutions.",
  },
];

export const services: ServiceItem[] = [
  {
    id: "quality-regulatory",
    category: "Compliance",
    title: "Quality & Regulatory",
    subtitle: "Total Quality & Regulatory Compliance",
    description:
      "Implementation of Quality Management Systems, Data Integrity & traceability, Computer System Validation (CSV), cGMP/cGLP readiness, and Investigation/CAPA governance for OOS, Deviation, OOT, and change control.",
    scope: [
      { label: "Standards", detail: "USFDA, EDQM, EUGMP, TGA, MHRA, WHO" },
      { label: "ISO", detail: "ISO 9001 & ISO 17025" },
    ],
    image: siteCleanroomImg,
  },
  {
    id: "third-party-audits",
    category: "Global Assurance",
    title: "Third Party Audits",
    subtitle: "Conducting Third Party Quality Audits Globally",
    description:
      "More than 100 external audits conducted across India, China, Italy, Europe (QP/CHMP EMA), US, Canada, Mexico, Japan (PMDA), Korea, and Africa for API, formulation, starting material, intermediate, contract labs, and warehouses.",
    scope: [
      { label: "Audits", detail: "100+ Global Sites" },
      { label: "Lead", detail: "ACCB & ISO 17025" },
    ],
    image: heroLabImg,
  },
  {
    id: "tech-transfer",
    category: "Process Chemistry",
    title: "Technology Transfer",
    subtitle: "Process Development & Cost Reduction",
    description:
      "API and intermediate process development, scale-up, troubleshooting, and cost optimization across all markets using Quality by Design (QbD), Value Stream Mapping (VSM), and the Unique Stretching Experiment approach.",
    scope: [
      { label: "Patents", detail: "11 Process Patents" },
      { label: "Method", detail: "QbD · VSM" },
    ],
    image: siteReactorsImg,
  },
  {
    id: "sourcing",
    category: "Supply Chain",
    title: "Raw Materials Sourcing",
    subtitle: "Raw Materials Sourcing & Supply",
    description:
      "Strategic qualification and reliable sourcing of APIs, intermediates, and specialty chemical raw materials backed by regulatory audit vetting and vendor quality evaluation.",
    scope: [
      { label: "Scope", detail: "APIs & Intermediates" },
      { label: "Vetting", detail: "Vendor Audits" },
    ],
    image: siteInstrumentationImg,
  },
  {
    id: "dish-approval",
    category: "Statutory Liaison",
    title: "DISH Approval",
    subtitle: "Directorate of Industrial Safety & Health",
    description:
      "Complete statutory liaison, plan approvals, factory licensing, and regulatory execution with DISH authorities, backed by 30+ years of senior advisory and execution experience.",
    scope: [
      { label: "Authority", detail: "DISH India" },
      { label: "Track Record", detail: "30+ Yrs Liaison" },
    ],
    image: siteMasterplanImg,
  },
  {
    id: "peso-license",
    category: "Explosives & Safety",
    title: "PESO License",
    subtitle: "Petroleum & Explosives Safety Organization",
    description:
      "End-to-end documentation, layout compliance, licensing, and execution with PESO authorities for tank farms, solvent storage, and hazardous chemical installations.",
    scope: [
      { label: "Authority", detail: "PESO Licensing" },
      { label: "Execution", detail: "Turnkey Approvals" },
    ],
    image: siteInstrumentationImg,
  },
  {
    id: "environmental-consulting",
    category: "Sustainability",
    title: "Environmental Consulting",
    subtitle: "EC, NIPL, ETP, STP, Carbon & Water Footprint",
    description:
      "Environmental Clearance (EC) across API-Pharma, Agro-Chem, Dyes, Sugar/Distillery, Thermal & Mining; Consent to Establish/Operate; ETP & STP turnkey design; CGWA permission; ASHRAE energy audits; ISO 14064 carbon accounting & LCA.",
    scope: [
      { label: "Accreditation", detail: "QCI EIA Coordinator" },
      { label: "Standards", detail: "ISO 14064 · ASHRAE" },
    ],
    image: envSoilCycleImg,
  },
  {
    id: "factory-act-audits",
    category: "Industrial Safety",
    title: "Factory's Act-1948 Audits",
    subtitle: "Safety, HAZOP, HIRA & Risk Assessment",
    description:
      "Comprehensive statutory safety audits under the Factories Act 1948, including HAZOP studies, HIRA, Chemical Compatibility Reports, Risk Assessment, and On-site & Off-site Emergency Plans.",
    scope: [
      { label: "Studies", detail: "HAZOP · HIRA" },
      { label: "Emergency", detail: "On/Off-site Plans" },
    ],
    image: siteReactorsImg,
  },
  {
    id: "engineering-design",
    category: "Turnkey Plants",
    title: "Engineering Design",
    subtitle: "HVAC, MEP, Automation & Turnkey Projects",
    description:
      "Multidisciplinary engineering consulting covering mechanical, HVAC, utility design, clean rooms, electrical systems, instrumentation, architecture, BOQs, statutory drawings, and greenfield plant execution.",
    scope: [
      { label: "Partner", detail: "Entech Solutions" },
      { label: "Scope", detail: "Clean Room · MEP" },
    ],
    image: siteCleanroomImg,
  },
];

export const metrics: MetricItem[] = [
  { value: "25+ Yrs", label: "Founder API & process R&D experience" },
  { value: "11", label: "API process patents contributed" },
  { value: "100+", label: "Global quality audits conducted" },
  { value: "30+ Yrs", label: "DISH & PESO liaison expertise" },
  { value: "33+ Yrs", label: "Greenfield plant & tech transfer" },
  { value: "14+", label: "Senior associates & specialists" },
];

export const founderProfile: AssociateProfile = {
  name: "Dr. Shashikant Kadam, Ph.D.",
  role: "Founder & CEO – Synthlectual Laboratories · Sr. Director – MSM Process Solutions Pvt. Ltd. · Director Business Development – Entech Solutions",
  department: "Chemical Process Development, Technology Transfer & Environmental Consulting",
  experience: "25+ Years",
  photo: kadamImg,
  highlights: [
    "More than 25 years in API Process Development, Scale-up, Commercialization, Technology Transfer, Troubleshooting & Cost Optimization, plus 7 years in Environmental Consulting.",
    "Contributed to 11 process patents covering various APIs; applies Quality by Design (QbD), Value Stream Mapping (VSM), and the Unique Stretching Experiment approach.",
    "Managed projects across India, Europe, and China; previously associated with Cipla Ltd., Torrent Pharmaceuticals, Lupin Ltd., Piramal Pharma, and Sanofi India Ltd.",
    "Ph.D. in Chemistry from Shivaji University, Kolhapur; serves as specialist consultant for DISH and PESO across API/fine chemicals, agrochemicals, dyes, sugar & distilleries, and mining.",
  ],
};

export const associateDivisions: AssociateDivision[] = [
  {
    id: "chemical-process",
    division: "Chemical & Process Development",
    leadSummary: "Dr. Shashikant Kadam, Ph.D.",
    experienceTag: "25+ Years",
    focus: "API R&D, Tech Transfer, Patents & Cost Optimization",
    summaryNote:
      "Led by Founder & CEO Dr. Shashikant Kadam since entering consulting in 2017—delivering specialized technical, regulatory, environmental, and operational consulting across chemical and pharmaceutical industries.",
    associates: [founderProfile],
  },
  {
    id: "quality-audits",
    division: "Quality Management Systems & Audits",
    leadSummary: "Mr. Rajesh Yadav (Sr. Director)",
    experienceTag: "25+ Years",
    focus: "USFDA, EUGMP, TGA, MHRA, WHO, ISO 9001 & 17025",
    summaryNote:
      "Comprehensive QMS gap analysis, data integrity, computer system validation, CAPA/OOS/OOT investigation, and global third-party regulatory audits.",
    associates: [
      {
        name: "Mr. Rajesh Yadav",
        role: "Sr. Director — Consulting for Quality Management Systems & Quality Audits",
        department: "M.Sc. Analytical Chemistry · Certified Lead Auditor (ISO 9001 & ISO 17025)",
        experience: "25+ Years",
        photo: yadavImg,
        highlights: [
          "Over 25 years in Pharma QA, QC, ADL, Team Management, Audit Management, troubleshooting, and production support.",
          "Hands-on QMS, Data Integrity & traceability, Data Governance, CSV support, cGMP/cGLP, regulatory & customer audits, and CHMP (EMA committee) auditor.",
          "Conducted 100+ external audits across China, Italy, Europe (QP), US, Canada, Mexico, Japan (PMDA), Iran, Korea, and African countries for API, Formulation, Starting Materials, Intermediates, Contract Labs, and Warehouses.",
          "Regulatory audit exposure across USFDA, EDQM, EUGMP, TGA, MHRA, WHO, ISO 9001, and ISO 17025; Technical Assessor of ISO 17025:2015 for ACCB; FDA Approved Chemist certificate in Chemical & Instrumental testing.",
        ],
      },
    ],
  },
  {
    id: "dish-peso",
    division: "DISH, PESO Consulting & Liaison",
    leadSummary: "Mr. Sanjay Apte & Mr. Prashant Ghangale",
    experienceTag: "30+ Years",
    focus: "DISH/PESO Liaison, Licensing, HAZOP & HIRA",
    summaryNote:
      "Dedicated statutory liaison and licensing execution team handling DISH & PESO authorities, safety audits, HAZOP, HIRA, and statutory compliance.",
    associates: [
      {
        name: "Mr. Sanjay Apte",
        role: "Senior Consultant — DISH / PESO Liaison",
        department: "DISH & PESO Authorities & Statutory Liaison",
        experience: "30 Years",
        photo: apteImg,
        highlights: [
          "30 years of experience (15 years professional + 15 years freelance) dealing directly with DISH and PESO authorities.",
          "Guides industrial organizations on best & safe practices, statutory requirements, rules & regulations, and authority liaison.",
          "Associated with Synthlectual Laboratories as Senior Consultant for the past 5 years.",
        ],
      },
      {
        name: "Mr. Prashant Ghangale",
        role: "Execution Expert — DISH / PESO Execution",
        department: "DISH & PESO Licensing, Safety Audit, HAZOP & HIRA",
        experience: "10+ Years",
        photo: ghangaleImg,
        highlights: [
          "Proven track record in executing DISH & PESO licenses, Safety Audits, HAZOP, and HIRA studies.",
          "10+ years of professional experience including 5+ years working closely with DISH and PESO authorities.",
          "Associated with Synthlectual Laboratories as Execution Expert for the past 5 years.",
        ],
      },
    ],
  },
  {
    id: "environmental",
    division: "Environmental Consulting (Universe Enviro)",
    leadSummary: "Dr. Adhikrao (Satish) Yewale, Ph.D. + 9 Staff",
    experienceTag: "20+ Years",
    focus: "EIA, EC, ETP/STP, Consent, CGWA, Carbon & LCA",
    summaryNote:
      "9-member environmental consulting practice founded by Dr. Adhikrao Yewale (Universe Enviro, est. 2017) under the ethos 'Growing in the Soil and giving back to Soil'.",
    associates: [
      {
        name: "Dr. Adhikrao (Satish) Yewale, Ph.D.",
        role: "Sr. Director — Environmental Consulting (Founder, Universe Enviro)",
        department: "M.Sc. Envi. Sc., Ph.D. · QCI Accredited EIA Coordinator",
        experience: "20 Years",
        photo: yewaleImg,
        highlights: [
          "Founded Universe Enviro in 2017 with 20 years of professional experience in Environmental Consulting.",
          "QCI Accredited EIA Coordinator specializing in modern Environmental Impact Assessment (EIA) techniques.",
          "Leads a 9-member specialist unit comprising 4 full-time technical staff, 3 Field Area Experts (FAE), and 2 management leaders.",
        ],
      },
    ],
    staffRoster: [
      "Pranoti (M.Sc. Envi. Sc.)",
      "Prajakta (BE. Chem.)",
      "Pooja Gore (M.Sc. Envi. Sc.)",
      "Pallavi Shinde (BE. Chem.)",
      "3 Field Area Experts (FAE)",
      "2 Management Leaders",
    ],
    serviceBullets: [
      "Environmental Clearance (EC): API-Pharma, Agro-Chem, Dyes & Intermediates, Fine & Specialty Chem, Sugar/Distillery/Co-gen, Thermal Power, Mining/Road/Building",
      "On-site & Off-site Emergency Plan, Risk Assessment, Chemical Compatibility & HAZOP Study Reports",
      "ETP (Effluent Treatment Plant) scheme & turnkey design; STP (Sewage Treatment Plant) with latest technology",
      "Consent Work (Consent to Establish & Consent to Operate) & Central Ground Water Authority (CGWA) Permission",
      "Comprehensive Energy Audits (ASHRAE Standard), Water Balancing & HVAC Optimization, Rainwater Harvesting & Green Belt",
      "Corporate Carbon Accounting (ISO 14064), Life Cycle Assessment (LCA), Water Footprint & Carbon Footprint Reports",
    ],
    diagram: {
      src: envSoilCycleImg,
      caption: 'Universe Enviro lifecycle model: "Growing in the Soil and giving back to Soil"',
    },
  },
  {
    id: "engineering",
    division: "Engineering Design Consulting (Entech Solutions)",
    leadSummary: "5 Key Engineering Experts (Kolhekar, Chaudhari, Nawale, Patil, Kulaye)",
    experienceTag: "Up to 33 Years",
    focus: "HVAC, MEP, Process Plant, Electrical & Architecture",
    summaryNote:
      "Multidisciplinary engineering design and turnkey plant execution team delivering clean rooms, instrumentation, utilities, electrical systems, and architectural engineering.",
    associates: [
      {
        name: "Mr. Vijay Kolhekar",
        role: "Projects Dept. — Mechanical, HVAC & Utility Design",
        department: "BE Mechanical",
        experience: "30 Years",
        photo: kolhekarImg,
        highlights: [
          "30 years of experience specializing in mechanical, HVAC, utility design, construction support, and business development.",
          "End-to-end expertise across design, consultancy, procurement, installation, testing, and validation.",
        ],
      },
      {
        name: "Mr. Hitendra Chaudhari",
        role: "Technology Dept. — Chemical Engineering & Greenfield Design",
        department: "Chemical Engineer from ICT",
        experience: "33 Years",
        photo: chaudhariImg,
        highlights: [
          "33 years of experience in leading professional companies.",
          "Core expertise in R&D, process development, technology transfer, cost reduction, and plant design for greenfield expansions.",
        ],
      },
      {
        name: "Mr. Pravin Nawale",
        role: "Sales & Marketing — Pharma & Biotech HVAC / Utilities",
        department: "BE Mechanical",
        experience: "15 Years",
        photo: nawaleImg,
        highlights: [
          "15 years of experience across chemical, pharmaceutical, and biotech industries.",
          "Specializes in HVAC, utility & layout design, procurement, installation, testing, commissioning, validation of process equipment, and project execution.",
        ],
      },
      {
        name: "Mr. Raju Patil",
        role: "Electrical Dept. — Industrial Electrical Systems",
        department: "BE Electrical",
        experience: "Senior Expert",
        photo: patilImg,
        highlights: [
          "Specializes in electrical consultancy, project execution, and engineering.",
          "Strong background in electrical systems design, implementation, and support across diverse industrial sectors.",
        ],
      },
      {
        name: "Mr. Ravindra Kulaye",
        role: "Architect — Industrial & Statutory Architectural Design",
        department: "Architect from JJ College of Architecture",
        experience: "15 Years",
        photo: kulayeImg,
        highlights: [
          "15 years of experience spanning industrial, institutional, commercial, residential, and interior projects.",
          "Skilled in concept designs, statutory drawings, construction drawings, estimation, BOQs, and project execution.",
        ],
      },
    ],
    siteGallery: [
      { title: "Greenfield Facility Masterplan", image: siteMasterplanImg },
      { title: "3D Reactor & Piping Design", image: siteReactorsImg },
      { title: "Clean Room Design", image: siteCleanroomImg },
      { title: "Process Instrumentation", image: siteInstrumentationImg },
    ],
  },
];

export const clients: ClientItem[] = [
  { name: "Piramal Pharma Limited", logo: piramalLogo, gridClass: "lg:col-start-1 lg:row-start-1" },
  { name: "PolyPeptide", logo: polypeptideLogo, gridClass: "lg:col-start-2 lg:row-start-1" },
  { name: "Arab API", logo: arabApiLogo, gridClass: "lg:col-start-3 lg:row-start-1" },
  { name: "Balaji Amines Ltd.", logo: balajiLogo, gridClass: "lg:col-start-4 lg:row-start-1" },
  { name: "Olon", logo: olonLogo, gridClass: "lg:col-start-1 lg:row-start-2" },
  { name: "DK Bio Pharma", logo: dkBiopharmaLogo, gridClass: "lg:col-start-2 lg:row-start-2" },
  { name: "Sagitta Private Limited", logo: sagittaLogo, gridClass: "lg:col-start-3 lg:row-start-2" },
  { name: "Eco Green Industries", logo: ecogreenLogo, gridClass: "lg:col-start-4 lg:row-start-2" },
  { name: "D.K. Pharmachem Pvt. Ltd.", logo: dkPharmachemLogo, gridClass: "lg:col-start-1 lg:row-start-3" },
  { name: "Galaxy Laboratories", logo: galaxyLogo, gridClass: "lg:col-start-2 lg:row-start-3" },
  { name: "Soujanya Life Sciences", logo: soujanyaLogo, gridClass: "lg:col-start-3 lg:row-start-3" },
];

export const allClientNames = [
  "Piramal Pharma Limited",
  "PolyPeptide",
  "Arab API",
  "Mankind",
  "Balaji Amines Ltd.",
  "Charms Chem",
  "LAPA",
  "D.K. Pharmachem Pvt. Ltd.",
  "DK Pharma Tech Pvt Ltd",
  "Surya",
  "Rathi Dye Chem Ltd.",
  "Galaxy Laboratories Private Limited",
  "Khandelwal Laboratories Pvt. Ltd.",
  "Bhushilpa",
  "Yenky Multiple Nutrients Pvt. Ltd.",
  "Elppe",
  "Innova Pharmactive Pvt. Ltd.",
  "Neowise Life Sciences",
  "Viswa",
  "Olon",
  "DK Bio Pharma",
  "Sagitta Private Limited",
  "Eco Green Industries Pvt. Ltd.",
  "Soujanya Life Sciences",
  "SVG Life Sciences",
  "DU Organics Pvt. Ltd.",
  "Sudarshan Pharma",
  "MVL Medisynth Pvt. Ltd.",
  "Aquila",
  "Arista Chemicals",
  "Earthchem Laboratories Private Limited",
  "Sarvesh Life Sciences Pvt. Ltd.",
  "Dasha",
];

export const executedProjects: ExecutedProject[] = [
  {
    id: "clean-room",
    title: "Clean Room Design & HVAC Validation",
    tag: "Entech Solutions",
    category: "Pharma Facilities",
    summary:
      "Turnkey ISO-classified clean room architecture, modular doors, epoxy flooring, pressure cascades, and HVAC utility integration engineered for cGMP compliance.",
    image: siteCleanroomImg,
  },
  {
    id: "instrumentation",
    title: "Process Instrumentation & Utility Automation",
    tag: "Entech Solutions",
    category: "Automation",
    summary:
      "Stainless steel process manifolds, automated control valves, PLC/SCADA instrumentation, and validation across API and specialty chemical manufacturing lines.",
    image: siteInstrumentationImg,
  },
  {
    id: "reactors-3d",
    title: "3D Reactor Layout & Process Piping Engineering",
    tag: "Entech Solutions",
    category: "Process Design",
    summary:
      "Detailed 3D CAD reactor skid modeling, utility header routing, and greenfield plant engineering led by ICT chemical and mechanical engineering specialists.",
    image: siteReactorsImg,
  },
  {
    id: "masterplan",
    title: "Greenfield Industrial Plant Masterplanning",
    tag: "Entech Solutions",
    category: "Turnkey Projects",
    summary:
      "End-to-end industrial campus layout, statutory drawings, BOQs, safety setbacks, ETP/STP integration, and construction supervision.",
    image: siteMasterplanImg,
  },
  {
    id: "soil-to-soil",
    title: "Growing in the Soil and Giving Back to Soil",
    tag: "Universe Enviro",
    category: "Environmental",
    summary:
      "Closed-loop bio-resource and effluent management consulting led by QCI Accredited EIA Coordinator Dr. Adhikrao Yewale and the 9-member Universe Enviro team.",
    image: envSoilCycleImg,
  },
];

export const additionalClientLogo = viswaLogo;

export const faqTabs: { id: FaqCategory; label: string }[] = [
  { id: "overview", label: "Overview" },
  { id: "quality", label: "Quality & Regulatory" },
  { id: "environment", label: "Environment" },
  { id: "engineering", label: "Engineering" },
];

export const faqs: Record<FaqCategory, FaqItem[]> = {
  overview: [
    {
      question: "What is Synthlectual Laboratories?",
      paragraphs: [
        "Synthlectual Laboratories is a legally registered Indian MSME based in Pune, Maharashtra (411041), providing integrated professional consulting services under one roof.",
        "Our expertise spans Chemistry & Technology, Quality Management and Quality Audits, Environmental Consulting, Statutory Compliance, Safety, and Engineering Consulting.",
      ],
    },
    {
      question: "What are Synthlectual Laboratories' legal & MSME registration details?",
      paragraphs: [
        "Registered Name: Synthlectual Laboratories (Category: Indian MSME).",
        "GST No.: 27ABQPK5020K1ZG · UDYAM Reg. No.: UDYAM-MH-26-0826414 · Enrolment Certificate No.: 99495013730P · Reg. Certificate / Intimation Receipt No.: 2531000319616634.",
      ],
    },
    {
      question: "Who founded Synthlectual Laboratories?",
      paragraphs: [
        "Synthlectual Laboratories was founded by Dr. Shashikant Kadam (Ph.D. in Chemistry, Shivaji University, Kolhapur), who serves as CEO and brings 25+ years of API process development, scale-up, tech transfer, and 11 process patents.",
      ],
    },
    {
      question: "Which industrial sectors does Synthlectual serve?",
      paragraphs: [
        "We support API & fine chemicals, pharmaceutical formulations, biotech, agrochemicals, dyes & intermediates, sugar & distilleries, thermal power, mining, and industrial construction sectors.",
      ],
      link: { label: "Explore Services & Capabilities", href: "#portfolio" },
    },
  ],
  quality: [
    {
      question: "Which regulatory audit frameworks do you support?",
      paragraphs: [
        "Led by Sr. Director Mr. Rajesh Yadav (25+ years), our Quality Management team supports USFDA, EDQM, EUGMP, TGA, MHRA, WHO, ISO 9001, and ISO 17025 readiness and gap analysis.",
        "Mr. Yadav has conducted 100+ external audits across India, China, Italy, Europe, US, Canada, Mexico, Japan (PMDA), Korea, and Africa.",
      ],
      link: { label: "Email quality@synthlectual.com", href: "mailto:quality@synthlectual.com" },
    },
    {
      question: "What QMS and Data Integrity services do you provide?",
      paragraphs: [
        "Implementation of QMS, Data Integrity & traceability, Data Governance, Computer System Validation (CSV), cGMP/cGLP training, and investigation/CAPA handling for OOS, Deviation, OOT, Incidents, and Change Control.",
      ],
    },
    {
      question: "How do you handle DISH & PESO statutory approvals?",
      paragraphs: [
        "Senior Consultant Mr. Sanjay Apte (30 years experience) and Execution Expert Mr. Prashant Ghangale (10+ years experience) handle DISH & PESO liaison, licensing, safety audits under the Factories Act 1948, HAZOP, and HIRA.",
      ],
      link: { label: "Email peso@synthlectual.com", href: "mailto:peso@synthlectual.com" },
    },
  ],
  environment: [
    {
      question: "What sectors are covered under Environmental Clearance (EC)?",
      paragraphs: [
        "We deliver EC consulting for API-Pharma, Agro-Chem, Dyes & Intermediates, Fine & Specialty Chemicals, Sugar, Distillery & Co-generation, Thermal Power Plants, and Mining / Road / Building Construction.",
      ],
      link: { label: "Email environmental@synthlectual.com", href: "mailto:environmental@synthlectual.com" },
    },
    {
      question: "Do you provide turnkey ETP, STP, and Pollution Control support?",
      paragraphs: [
        "Yes. Through Universe Enviro (led by QCI Accredited EIA Coordinator Dr. Adhikrao Yewale), we provide Consent to Establish & Consent to Operate work, ETP schemes & turnkey contracts, STP units, CGWA permissions, and rainwater harvesting.",
      ],
    },
    {
      question: "Do you conduct Carbon Footprint, Water Footprint, and LCA studies?",
      paragraphs: [
        "Yes. We conduct Corporate Carbon Accounting (ISO 14064), Life Cycle Assessment (LCA) studies/reports, Water & Carbon Footprint assessments, and Comprehensive Energy Audits (ASHRAE Standard).",
      ],
    },
  ],
  engineering: [
    {
      question: "What engineering disciplines are available under your associates?",
      paragraphs: [
        "Through Entech Solutions and our 5 key engineering experts—Mr. Vijay Kolhekar (Mechanical/HVAC, 30 yrs), Mr. Hitendra Chaudhari (Chem. Eng. ICT, 33 yrs), Mr. Pravin Nawale (HVAC/Biotech, 15 yrs), Mr. Raju Patil (Electrical), and Mr. Ravindra Kulaye (Architect, JJ College, 15 yrs)—we deliver complete plant engineering.",
      ],
    },
    {
      question: "Can Synthlectual support greenfield turnkey plant setup?",
      paragraphs: [
        "Yes. From process technology transfer and greenfield plant design to statutory drawings, BOQs, clean room design, MEP, instrumentation, automation, testing, commissioning, and validation.",
      ],
      link: { label: "View Engineering Associates", href: "#associates" },
    },
  ],
};
