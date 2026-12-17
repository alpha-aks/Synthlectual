import heroLabImg from "../assets/hero-lab.jpg";
import synthlectualLogo from "../assets/synthlectual-logo.png";
import trademarkCertImg from "../assets/trademark-certificate.jpg";

// Founder & Associates portraits (extracted from Synthlectual Company Profile_New.pdf)
import kadamImg from "../assets/team/shashikant-kadam.jpg";
import yadavImg from "../assets/team/rajesh-yadav.jpg";
import apteImg from "../assets/team/sanjay-apte.jpg";
import ghangaleImg from "../assets/team/prashant-ghangale.jpg";
import jagtapImg from "../assets/team/sonal-jagtap.jpg";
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

// Client Logos (33 exact logos from Synthlectual Company Profile_New.pptx Slides 12 & 13)
import piramalLogo from "../assets/clients/piramal.jpg";
import polypeptideLogo from "../assets/clients/polypeptide.png";
import arabApiLogo from "../assets/clients/arab-api.jpg";
import mankindLogo from "../assets/clients/mankind.png";
import balajiLogo from "../assets/clients/balaji.jpg";
import charmsChemLogo from "../assets/clients/charms-chem.jpg";
import lapaLogo from "../assets/clients/lapa.png";
import dkPharmachemLogo from "../assets/clients/dk-pharmachem.png";
import dkPharmaTechLogo from "../assets/clients/dk-pharma-tech.jpg";
import suryaLogo from "../assets/clients/surya.jpg";
import rathiDyeChemLogo from "../assets/clients/rathi-dye-chem.jpg";
import galaxyLogo from "../assets/clients/galaxy.png";
import khandelwalLogo from "../assets/clients/khandelwal.jpg";
import bhushilpaLogo from "../assets/clients/bhushilpa.jpg";
import yenkyLogo from "../assets/clients/yenky.png";
import elppeLogo from "../assets/clients/elppe.jpg";
import innovaLogo from "../assets/clients/innova.png";
import neowiseLogo from "../assets/clients/neowise.jpg";
import viswaLogo from "../assets/clients/viswa.png";
import olonLogo from "../assets/clients/olon.jpg";
import dkBiopharmaLogo from "../assets/clients/dk-biopharma.jpg";
import sagittaLogo from "../assets/clients/sagitta.png";
import ecogreenLogo from "../assets/clients/ecogreen.png";
import soujanyaLogo from "../assets/clients/soujanya.png";
import svgLifeSciencesLogo from "../assets/clients/svg-lifesciences.png";
import duOrganicsLogo from "../assets/clients/du-organics.png";
import sudarshanPharmaLogo from "../assets/clients/sudarshan-pharma.png";
import mvlMedisynthLogo from "../assets/clients/mvl-medisynth.png";
import aquilaLogo from "../assets/clients/aquila.png";
import aristaChemicalsLogo from "../assets/clients/arista-chemicals.png";
import earthchemLogo from "../assets/clients/earthchem.jpg";
import sarveshLifeSciencesLogo from "../assets/clients/sarvesh-lifesciences.png";
import dashaLogo from "../assets/clients/dasha.jpg";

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
  photo?: string;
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
  gridClass?: string;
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
  trademarkCert: trademarkCertImg,
};

export const COMPANY_INFO = {
  name: "Synthlectual Laboratories",
  tagline: "Chemistry, Statutory, Regulatory, Safety & Environment goes hand in hand",
  address: "Pune & Thane, Maharashtra, India",
  phone: "+91 85111 20808",
  email: "synthlectual@gmail.com",
  offices: [
    {
      name: "Pune Office",
      contactPerson: "Dr. Shashikant V. Kadam, Ph.D",
      address:
        "RH-1, Shivganga Heights, S. No.21, Dhayari Phata, Sinhgad Road, Pune, Maharashtra, India, 411041",
      phone: "+91 85111 20808",
      email: "synthlectual@gmail.com",
    },
    {
      name: "Thane Office",
      contactPerson: "C/O-Pristine Environmental Solutions",
      address:
        "B/B -202, Regal Plaza, Opp. Hiranandani Meadows, Lokpuram, Thane (W), India, 400610",
      phone: "+91 85111 20808",
      email: "synthlectual@gmail.com",
    },
  ],
  legal: [
    { label: "Reg. Name", value: "Synthlectual Laboratories" },
    { label: "GST No.", value: "27ABQPK5020K1ZG" },
    { label: "UDYAM REG. No.", value: "UDYAM-MH-26-0826414" },
    { label: "Category", value: "MSME" },
    { label: "Enrolment Certificate No.", value: "99495013730P" },
    { label: "Reg. Certificate / Intimation Receipt No.", value: "2531000319616634" },
  ],
  trademark: {
    wordmark: "SYNTHLECTUAL",
    number: "6863072",
    classNo: "Class 42",
    certificateNo: "4069731",
    journalNo: "2269",
    registeredDate: "18 February 2025",
    sealedDate: "26 November 2026",
    validity: "10 Years (Renewable every 10 years)",
    registry: "Trade Marks Registry, Government of India (Mumbai)",
    proprietor:
      "Shashikant Vitthal Kadam trading as Synthlectual Laboratories (Proprietorship, Pune 411041)",
    scope:
      "Consultancy in the field of Chemistry / Consultancy Services related to Chemicals & Chemistry",
    pdfHref: "/trademark-synthlectual.pdf",
  },
  vision:
    'To solve The Mystery of "Chemical, Environmental & Regulatory Complications" through a strong knowledge of Chemical Processes, The Best Environmental Impact Assessment Model, Regulatory Expertise, Safety Practices, & Engineering Designs for reducing the damage to environment, human being, & economy ensuring the growth of industrial sector.',
  mission:
    "To empower the manufacturing industry sector by offering services such as Chemical Technologies, Quality Management Audit Support, DISH & PESO Approval, Environmental Clearance, State Pollution Control support, Central Pollution Control Board, Sewage & Effluent Treatment Techniques, Engineering Design Consulting and improve the ways of working through continuous optimization.",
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
      "R&D & Technology Transfer for APIs, Intermediates & Chemicals, Scale-up, Commercialization, Cost Reduction, Raw Material Sourcing, and 11 process patents backed by QbD & VSM.",
  },
  {
    key: "mfg",
    number: "02",
    label: "Quality, Statutory & Environment",
    keyword: "compliance",
    detail:
      "Global cGMP/ISO 9001/17025 Quality Audits (USFDA, EDQM, EUGMP, TGA, MHRA, WHO), MPCB & CPCB (CTE, CTO, CCCR & EPR), DISH & PESO Approvals, Environmental Clearance, ETP/STP, Rule-9, LCA & Carbon/Water Footprint.",
  },
  {
    key: "com",
    number: "03",
    label: "Engineering Consulting",
    keyword: "engineering",
    detail:
      "HVAC, MEP, Automation, Turnkey Projects, Process Equipment Design & Fabrication, Clean Room Design, Instrumentation, Electrical Systems & Architecture with Entech Solutions.",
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
    id: "mpcb-cpcb",
    category: "Pollution Control",
    title: "MPCB & CPCB",
    subtitle: "CTE, CTO, CCCR & EPR (Extended Producer Responsibility)",
    description:
      "Guided by a senior-most retired MPCB Officer on board with Synthlectual Labs—supporting State Pollution Control Board (MPCB) and Central Pollution Control Board (CPCB) permissions including CTE, CTO, CCCR, and EPR within clear timelines.",
    scope: [
      { label: "Boards", detail: "MPCB · CPCB" },
      { label: "Permissions", detail: "CTE · CTO · CCCR · EPR" },
    ],
    image: envSoilCycleImg,
  },
  {
    id: "dish-peso-approval",
    category: "Statutory Liaison",
    title: "DISH & PESO Approval / License",
    subtitle: "Plan Approval, PESO License, Amendment & Renewal",
    description:
      "Complete statutory liaison and execution with DISH and PESO authorities—plan approvals, petroleum/solvent Class-A, B & C and gas storage licenses, amendments, renewals, and local authority NOCs (Fire, Tree, Drainage, MSEDCL, PWD, Forest, Highway).",
    scope: [
      { label: "Authorities", detail: "DISH · PESO · Local NOCs" },
      { label: "Scope", detail: "Approval · Amendment · Renewal" },
    ],
    image: siteMasterplanImg,
  },
  {
    id: "environmental-consulting",
    category: "Sustainability",
    title: "Environmental Consulting",
    subtitle: "EC, NIPL, ETP, STP, EPR, Rule-9 & Footprint",
    description:
      "Environmental Clearance (EC), NIPL, ETP & STP turnkey schemes, EPR, Rule-9 (HW & Other waste), Forest Distance Certificate, CGWA permission, ASHRAE Energy Audits, ISO 14064 Corporate Carbon Accounting, Carbon & Water Footprint, and LCA.",
    scope: [
      { label: "Clearances", detail: "EC · NIPL · Rule-9 · EPR" },
      { label: "Studies", detail: "Carbon & Water Footprint · LCA" },
    ],
    image: envSoilCycleImg,
  },
  {
    id: "tech-transfer",
    category: "Process Chemistry",
    title: "R&D & Technology Transfer",
    subtitle: "Process Development & Cost Reduction for APIs, Intermediates & Chemicals",
    description:
      "Process development, scale-up, commercialization, technology transfer, troubleshooting, and cost reduction for APIs, intermediates, and chemicals across all markets using QbD, Value Stream Mapping (VSM), and 11 process patents.",
    scope: [
      { label: "Patents", detail: "11 Process Patents" },
      { label: "Markets", detail: "APIs · Intermediates · Chemicals" },
    ],
    image: siteReactorsImg,
  },
  {
    id: "sourcing",
    category: "Supply Chain",
    title: "Sourcing",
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
    id: "factory-act-audits",
    category: "Industrial Safety",
    title: "Audits under Factory's Act-1948",
    subtitle: "Safety, HAZOP, HIRA, Risk Assessment & Emergency Plans",
    description:
      "Comprehensive statutory safety audits under the Factories Act 1948, including HAZOP studies, HIRA, Chemical Compatibility Reports, Risk Assessment, and On-site & Off-site Emergency Plans.",
    scope: [
      { label: "Studies", detail: "HAZOP · HIRA · Risk" },
      { label: "Emergency", detail: "On-site & Off-site Plans" },
    ],
    image: siteReactorsImg,
  },
  {
    id: "engineering-design",
    category: "Turnkey Plants",
    title: "Engineering Design",
    subtitle: "HVAC, MEP, Automation, Turnkey Projects & Process Equipment",
    description:
      "Multidisciplinary engineering consulting covering mechanical, HVAC, MEP, automation, clean room design, process equipment design & fabrication, instrumentation, electrical systems, architecture, BOQs, and turnkey greenfield execution.",
    scope: [
      { label: "Scope", detail: "HVAC · MEP · Automation" },
      { label: "Equipment", detail: "Design & Fabrication" },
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
  { value: "16+", label: "Senior associates & specialists" },
];

export const founderProfile: AssociateProfile = {
  name: "Dr. Shashikant Kadam, Ph.D.",
  role: "Founder & CEO – Synthlectual Laboratories · Sr. Director – MSM Process Solutions Pvt. Ltd. · Director Business Development – Entech Solutions",
  department: "Process Development, Technology Transfer & Environmental Consulting",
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
    id: "mpcb-dish-peso",
    division: "MPCB/CPCB, DISH, PESO Consulting & Liaison",
    leadSummary: "Retd. MPCB Officer, Sanjay Apte, Prashant Ghangale & Sonal Jagtap",
    experienceTag: "30+ Years",
    focus: "MPCB/CPCB (CTE/CTO/EPR), DISH/PESO, Local NOCs & HAZOP",
    summaryNote:
      "Dedicated statutory & pollution control liaison team handling MPCB/CPCB permissions (CTE, CTO, CCCR & EPR), DISH & PESO licensing, local authority NOCs, safety audits, HAZOP, and HIRA.",
    associates: [
      {
        name: "Retd. MPCB Officer",
        role: "Senior Advisor — State & Central Pollution Control Board Permissions",
        department: "MPCB & CPCB Advisory (Associated with Synthlectual since 2026)",
        experience: "Senior Retired Officer",
        highlights: [
          "Senior-most retired Maharashtra Pollution Control Board (MPCB) Officer on board with Synthlectual Labs.",
          "Guides industrial clients on State Pollution Control & Central Pollution Control permissions (CTE, CTO, CCCR & EPR etc.) with complete clarity and timeline adherence.",
        ],
      },
      {
        name: "Mr. Sanjay Apte",
        role: "Senior Consultant — DISH, PESO Liaison",
        department: "DISH & PESO Authorities (Associated with Synthlectual since 2021)",
        experience: "30 Years",
        photo: apteImg,
        highlights: [
          "30 years of experience (15 years professional + 15 years freelance) dealing directly with DISH and PESO authorities.",
          "Guides industry on best & safe practices, statutory requirements, rules & regulations, and authority liaison.",
          "Associated with Synthlectual Labs as Senior Consultant since 2021.",
        ],
      },
      {
        name: "Mr. Prashant Ghangale",
        role: "Execution Expert — PESO Execution",
        department: "DISH & PESO License, Safety Audit, HAZOP & HIRA (Since 2023)",
        experience: "10+ Years",
        photo: ghangaleImg,
        highlights: [
          "Proven track record in executing DISH & PESO licenses, Safety Audits, HAZOP, and HIRA studies.",
          "10+ years of professional experience including 5+ years working directly with DISH and PESO authorities.",
          "Associated with Synthlectual Labs as Execution Expert since 2023.",
        ],
      },
      {
        name: "Mr. Sonal Jagtap",
        role: "Specialist — Liaison & Local Assistance",
        department: "Petroleum Storage, PESO & Local Authority NOCs (Since 2022)",
        experience: "PESO & Local NOCs",
        photo: jagtapImg,
        highlights: [
          "Petroleum Product Storage Permissions for Class-A, B & C Solvents including various Gas storages and PESO permissions.",
          "Secures NOCs from local authorities: Fire Department, Tree, Storm Water, Drainage, Health, MSEDCL, PWD, Gram Panchayat, Irrigation, Forest, and Highway authorities.",
          "Associated with Synthlectual Labs since 2022.",
        ],
      },
    ],
  },
  {
    id: "environmental",
    division: "Environmental Consulting (Universe Enviro)",
    leadSummary: "Dr. Adhikrao Yewale, Ph.D. + 9 Staff",
    experienceTag: "20+ Years",
    focus: "EIA, EC, ETP/STP, Consent, CGWA, Carbon & LCA",
    summaryNote:
      "9-member environmental consulting practice founded by Dr. Adhikrao Yewale (Universe Enviro, est. 2017) under the ethos 'Growing in the Soil and giving back to Soil'.",
    associates: [
      {
        name: "Dr. Adhikrao Yewale, Ph.D.",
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
      "Multidisciplinary engineering design and turnkey plant execution team delivering clean rooms, process equipment design & fabrication, instrumentation, utilities, electrical systems, and architectural engineering.",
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
  { name: "Piramal Pharma Limited", logo: piramalLogo },
  { name: "PolyPeptide", logo: polypeptideLogo },
  { name: "Arab API", logo: arabApiLogo },
  { name: "Mankind", logo: mankindLogo },
  { name: "Balaji Amines Ltd.", logo: balajiLogo },
  { name: "Charms Chem", logo: charmsChemLogo },
  { name: "LAPA", logo: lapaLogo },
  { name: "D.K. Pharmachem Pvt. Ltd.", logo: dkPharmachemLogo },
  { name: "DK Pharma Tech Pvt Ltd", logo: dkPharmaTechLogo },
  { name: "Surya", logo: suryaLogo },
  { name: "Rathi Dye Chem Ltd.", logo: rathiDyeChemLogo },
  { name: "Galaxy Laboratories Private Limited", logo: galaxyLogo },
  { name: "Khandelwal Laboratories Pvt. Ltd.", logo: khandelwalLogo },
  { name: "Bhushilpa", logo: bhushilpaLogo },
  { name: "Yenky Multiple Nutrients Pvt. Ltd.", logo: yenkyLogo },
  { name: "Elppe", logo: elppeLogo },
  { name: "Innova Pharmactive Pvt. Ltd.", logo: innovaLogo },
  { name: "Neowise Life Sciences", logo: neowiseLogo },
  { name: "Viswa", logo: viswaLogo },
  { name: "Olon", logo: olonLogo },
  { name: "DK Bio Pharma", logo: dkBiopharmaLogo },
  { name: "Sagitta Private Limited", logo: sagittaLogo },
  { name: "Eco Green Industries Pvt. Ltd.", logo: ecogreenLogo },
  { name: "Soujanya Life Sciences", logo: soujanyaLogo },
  { name: "SVG Life Sciences", logo: svgLifeSciencesLogo },
  { name: "DU Organics Pvt. Ltd.", logo: duOrganicsLogo },
  { name: "Sudarshan Pharma", logo: sudarshanPharmaLogo },
  { name: "MVL Medisynth Pvt. Ltd.", logo: mvlMedisynthLogo },
  { name: "Aquila", logo: aquilaLogo },
  { name: "Arista Chemicals", logo: aristaChemicalsLogo },
  { name: "Earthchem Laboratories Private Limited", logo: earthchemLogo },
  { name: "Sarvesh Life Sciences Pvt. Ltd.", logo: sarveshLifeSciencesLogo },
  { name: "Dasha", logo: dashaLogo },
];

export const allClientNames = clients.map((client) => client.name);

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
        "Synthlectual Laboratories is a legally registered Indian MSME with offices in Pune and Thane (W), Maharashtra, providing integrated professional consulting services under one roof.",
        "Our expertise spans Chemistry & Technology, Quality Management and Quality Audits, Environmental Consulting, MPCB/CPCB, DISH/PESO Statutory Compliance, Safety, and Engineering Design Consulting.",
      ],
    },
    {
      question: "Where are Synthlectual Laboratories' offices located?",
      paragraphs: [
        "Pune Office: Dr. Shashikant V. Kadam, Ph.D — RH-1, Shivganga Heights, S. No.21, Dhayari Phata, Sinhgad Road, Pune, Maharashtra, India, 411041.",
        "Thane Office: C/O-Pristine Environmental Solutions, B/B -202, Regal Plaza, Opp. Hiranandani Meadows, Lokpuram, Thane (W), India, 400610.",
      ],
      link: { label: "Email synthlectual@gmail.com", href: "mailto:synthlectual@gmail.com" },
    },
    {
      question: "What are Synthlectual Laboratories' legal & MSME registration details?",
      paragraphs: [
        "Registered Name: Synthlectual Laboratories (Category: MSME).",
        "GST No.: 27ABQPK5020K1ZG · UDYAM Reg. No.: UDYAM-MH-26-0826414 · Enrolment Certificate No.: 99495013730P · Reg. Certificate / Intimation Receipt No.: 2531000319616634.",
      ],
    },
    {
      question: "Who founded Synthlectual Laboratories?",
      paragraphs: [
        "Synthlectual Laboratories was founded by Dr. Shashikant Kadam (Ph.D. in Chemistry, Shivaji University, Kolhapur), who serves as Founder & CEO and brings 25+ years of API process development, scale-up, tech transfer, and 11 process patents.",
      ],
    },
  ],
  quality: [
    {
      question: "Which regulatory audit frameworks do you support?",
      paragraphs: [
        "Led by Sr. Director Mr. Rajesh Yadav (25+ years), our Quality Management team supports USFDA, EDQM, EUGMP, TGA, MHRA, WHO, ISO 9001, and ISO 17025 readiness and gap analysis.",
        "Mr. Yadav has conducted 100+ external audits across India, China, Italy, Europe, US, Canada, Mexico, Japan (PMDA), Korea, and Africa.",
      ],
    },
    {
      question: "What MPCB, CPCB, DISH & PESO statutory services do you provide?",
      paragraphs: [
        "Our MPCB/CPCB, DISH & PESO team—including a Senior Retired MPCB Officer (since 2026), Mr. Sanjay Apte (30 yrs), Mr. Prashant Ghangale (10+ yrs), and Mr. Sonal Jagtap (since 2022)—handles CTE, CTO, CCCR, EPR, plan approvals, Class-A/B/C solvent & gas storage licenses, amendments, renewals, safety audits, HAZOP, HIRA, and local authority NOCs.",
      ],
      link: { label: "Meet our Statutory & Liaison Team", href: "#associates" },
    },
  ],
  environment: [
    {
      question: "What sectors and clearances are covered under Environmental Consulting?",
      paragraphs: [
        "We deliver EC, NIPL, ETP, STP, EPR, Rule-9 (HW & Other waste), and Forest Distance Certificates across API-Pharma, Agro-Chem, Dyes & Intermediates, Fine & Specialty Chemicals, Sugar/Distillery/Co-gen, Thermal Power, and Mining/Road/Building Construction.",
      ],
    },
    {
      question: "Do you provide turnkey ETP, STP, and Carbon / Water Footprint studies?",
      paragraphs: [
        "Yes. Through Universe Enviro (led by QCI Accredited EIA Coordinator Dr. Adhikrao Yewale), we provide turnkey ETP & STP schemes, Consent to Establish & Operate, CGWA permissions, Corporate Carbon Accounting (ISO 14064), LCA studies, ASHRAE Energy Audits, and Water/Carbon Footprint reports.",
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
      question: "Can Synthlectual support process equipment design & turnkey greenfield plants?",
      paragraphs: [
        "Yes. From R&D technology transfer and greenfield plant design to Process Equipment Design & Fabrication, statutory drawings, BOQs, clean room design, MEP, HVAC, automation, instrumentation, testing, commissioning, and validation.",
      ],
      link: { label: "View Engineering Associates", href: "#associates" },
    },
  ],
};
