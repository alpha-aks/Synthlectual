import {
  associateDivisions,
  clients,
  COMPANY_INFO,
  executedProjects,
  faqs,
  founderProfile,
  metrics,
  pillars,
  services,
} from "./synthlectualData";

export interface BotSection {
  heading: string;
  bullets: string[];
}

export interface BotReply {
  title: string;
  body: string;
  sections?: BotSection[];
  highlights?: string[];
  action?: "open-contact" | "goto-clients" | "goto-associates";
  actionLabel?: string;
  followUps: string[];
}

interface IntentRule {
  id: string;
  keywords: string[];
  weight?: number;
  build: (query: string) => BotReply;
}

const RULES: IntentRule[] = [
  {
    id: "chemical-engineering",
    keywords: [
      "chemical engineering",
      "chemical engineer",
      "chem eng",
      "ict",
      "chaudhari",
      "hitendra",
      "reactor",
      "piping",
      "skid",
      "process equipment",
      "equipment design",
      "fabrication",
      "greenfield",
      "plant design",
      "brownfield",
      "utility",
      "utilities",
      "hvac",
      "mep",
      "automation",
      "instrumentation",
      "scada",
      "plc",
      "cleanroom",
      "clean room",
      "entech",
      "kolhekar",
      "nawale",
      "patil",
      "kulaye",
      "boq",
      "commissioning",
      "validation",
      "chemical plant",
    ],
    weight: 4,
    build: () => ({
      title: "Chemical Engineering, Process Plant Design & Entech Solutions",
      body: "Synthlectual Laboratories integrates deep chemical engineering with process R&D, safety compliance, and turnkey plant execution alongside Entech Solutions—guiding industrial projects from lab synthesis all the way through commissioned greenfield manufacturing plants.",
      sections: [
        {
          heading: "Chemical Engineering & Process Design Leads",
          bullets: [
            "Mr. Hitendra Chaudhari (Technology Dept. — Chemical Engineer from ICT, 33 Years Experience): Leads R&D scale-up, chemical process development, technology transfer, cost reduction, and plant design for greenfield expansions.",
            "Dr. Shashikant V. Kadam, Ph.D. (Founder & CEO — 25+ Years, 11 API Process Patents): Directs API/intermediate synthesis, Quality by Design (QbD), Value Stream Mapping (VSM), Unique Stretching Experiment, and Entech Solutions business development.",
          ],
        },
        {
          heading: "Process Equipment, Reactors & Plant Engineering",
          bullets: [
            "3D Reactor Layout & Process Piping: Detailed 3D CAD reactor skid modeling, stainless steel process manifolds, and utility header routing.",
            "Process Equipment Design & Fabrication: End-to-end engineering sizing, procurement, installation, testing, commissioning, and validation.",
            "Automation & Process Instrumentation: Control valves, PLC/SCADA instrumentation, and validation across API and specialty chemical lines.",
            "ISO Clean Room & Utility Engineering: Modular doors, epoxy flooring, pressure cascades, HVAC optimization, and water balancing.",
          ],
        },
        {
          heading: "Multidisciplinary Engineering Principals (Entech Solutions)",
          bullets: [
            "Mr. Vijay Kolhekar (BE Mechanical, 30 Years): Mechanical, HVAC, utility design, construction support, procurement, testing & validation.",
            "Mr. Pravin Nawale (BE Mechanical, 15 Years): Pharma, chemical & biotech HVAC, layout design, equipment commissioning & execution.",
            "Mr. Raju Patil (BE Electrical, Senior Expert): Industrial electrical consultancy, power systems engineering & site execution.",
            "Mr. Ravindra Kulaye (Architect — JJ College of Architecture, 15 Years): Concept designs, statutory drawings, construction drawings, estimation & BOQs.",
          ],
        },
        {
          heading: "Chemical Safety, Effluent & Statutory Integration",
          bullets: [
            "HAZOP, HIRA, Chemical Compatibility Reports, Risk Assessment & On-site/Off-site Emergency Plans under Factories Act 1948.",
            "DISH Plan Approvals & PESO Class-A/B/C Solvent & Gas Storage Licensing (Sanjay Apte, Prashant Ghangale, Sonal Jagtap).",
            "MPCB/CPCB Consent (CTE, CTO, CCCR, EPR, Rule-9) & turnkey ETP/STP systems supported by BE Chemical engineers (Prajakta & Pallavi Shinde) at Universe Enviro.",
          ],
        },
      ],
      action: "goto-associates",
      actionLabel: "View Engineering & Process Associates",
      followUps: [
        "API Process R&D, Patents & Tech Transfer",
        "HAZOP, HIRA, DISH & PESO Safety",
        "Give me all services & complete company info",
      ],
    }),
  },
  {
    id: "all-info",
    keywords: [
      "all info",
      "all the things",
      "everything",
      "complete",
      "full details",
      "all services",
      "overview",
      "about synthlectual",
      "what do you do",
      "company profile",
      "brochure",
      "pillars",
      "vision",
      "mission",
    ],
    weight: 4,
    build: () => ({
      title: "Complete Guide to Synthlectual Laboratories",
      body: `${COMPANY_INFO.name} is a legally registered Indian MSME (${COMPANY_INFO.address}) operating under the principle: "${COMPANY_INFO.tagline}". We provide 9 integrated service lines across 5 multidisciplinary divisions with 16+ senior associates and 33+ major industrial clients.`,
      sections: [
        {
          heading: "Three Strategic Pillars",
          bullets: pillars.map((p) => `${p.number} · ${p.label}: ${p.detail}`),
        },
        {
          heading: "All 9 Consulting & Technical Services",
          bullets: services.map((s) => `${s.title} (${s.category}): ${s.subtitle}`),
        },
        {
          heading: "Key Track Record Metrics",
          bullets: metrics.map((m) => `${m.value} — ${m.label}`),
        },
        {
          heading: "5 Specialist Divisions",
          bullets: associateDivisions.map(
            (d) => `${d.division} — ${d.leadSummary} (${d.experienceTag}): ${d.focus}`
          ),
        },
        {
          heading: "Offices, Vision & Legal Registration",
          bullets: [
            `Vision: ${COMPANY_INFO.vision}`,
            `Mission: ${COMPANY_INFO.mission}`,
            `Pune Office: ${COMPANY_INFO.offices[0].address}`,
            `Thane Office: ${COMPANY_INFO.offices[1].address}`,
            `Contact: ${COMPANY_INFO.phone} | ${COMPANY_INFO.email} | GST: 27ABQPK5020K1ZG | UDYAM: UDYAM-MH-26-0826414`,
          ],
        },
      ],
      action: "open-contact",
      actionLabel: "Send Your Requirement",
      followUps: [
        "Chemical engineering & turnkey plant design",
        "MPCB/CPCB, DISH & PESO statutory approvals",
        "Quality audits (USFDA, EDQM, EUGMP)",
      ],
    }),
  },
  {
    id: "greeting",
    keywords: ["hi", "hello", "hey", "good morning", "good afternoon", "good evening", "start", "help"],
    weight: 1,
    build: () => ({
      title: "Synthlectual AI Support",
      body: `Hello! I'm your instant support assistant for ${COMPANY_INFO.name} (${COMPANY_INFO.address}). Ask me anything about Chemical Engineering, Process R&D, Global Quality Audits, MPCB/CPCB, DISH & PESO, Environmental Consulting, Associates, or our 33+ Clients.`,
      sections: [
        {
          heading: "What I Can Help With Immediately",
          bullets: [
            "Chemical Engineering, Greenfield Plant & 3D Reactor Design (Entech Solutions)",
            "API Process R&D, Scale-up, Tech Transfer & 11 Process Patents",
            "Quality Management & Audits (USFDA, EDQM, EUGMP, TGA, MHRA, WHO, ISO 9001/17025)",
            "MPCB & CPCB Permissions (CTE, CTO, CCCR, EPR) + DISH & PESO Licensing + HAZOP/HIRA",
            "Environmental Clearances (EC, NIPL, Rule-9, ETP/STP, LCA, Carbon & Water Footprint)",
            "All 16+ Associate Profiles, 33 Clients, Pune/Thane Offices & MSME Legal Details",
          ],
        },
      ],
      action: "open-contact",
      actionLabel: "Request Direct Consultation",
      followUps: [
        "Chemical Engineering & Plant Design",
        "Complete Services & Company Overview",
        "Pune & Thane Offices & GST/UDYAM",
      ],
    }),
  },
  {
    id: "chemistry-rd",
    keywords: [
      "chemistry",
      "r&d",
      "rd",
      "research",
      "api",
      "process",
      "patent",
      "patents",
      "tech transfer",
      "technology transfer",
      "scale up",
      "scale-up",
      "cost reduction",
      "qbd",
      "vsm",
      "kadam",
      "shashikant",
      "ceo",
      "founder",
      "synthesis",
      "intermediate",
      "molecule",
      "stretching",
    ],
    weight: 3,
    build: () => {
      const srv = services.find((s) => s.id === "tech-transfer");
      return {
        title: "Chemistry & Technology — API R&D, Patents & Tech Transfer",
        body: `Led by Founder & CEO Dr. Shashikant Kadam (Ph.D. in Chemistry, Shivaji University, Kolhapur), Synthlectual delivers specialized process development, scale-up, commercialization, troubleshooting, and cost optimization across India, Europe, and China. ${srv?.description ?? ""}`,
        sections: [
          {
            heading: "Founder Experience & Credentials",
            bullets: founderProfile.highlights,
          },
          {
            heading: "Technical Scope & Methodologies",
            bullets: [
              "Process Development & Route Scouting for APIs, Intermediates & Specialty Chemicals",
              "Lab-to-Plant Scale-up, Technology Transfer & Commercialization",
              "Quality by Design (QbD), Value Stream Mapping (VSM) & Unique Stretching Experiment",
              "Raw Materials Sourcing, Vendor Vetting & Cost Reduction Engineering",
            ],
          },
        ],
        action: "goto-associates",
        actionLabel: "View Associates & Team",
        followUps: [
          "Chemical Engineering & Plant Design",
          "Raw materials sourcing & vendor audits",
          "Book R&D consultation",
        ],
      };
    },
  },
  {
    id: "quality-audits",
    keywords: [
      "quality",
      "audit",
      "audits",
      "usfda",
      "fda",
      "edqm",
      "eugmp",
      "eu gmp",
      "tga",
      "mhra",
      "who",
      "iso",
      "17025",
      "9001",
      "qms",
      "csv",
      "data integrity",
      "capa",
      "oos",
      "oot",
      "deviation",
      "yadav",
      "rajesh",
      "gmp",
      "glp",
      "third party",
    ],
    weight: 3,
    build: () => ({
      title: "Quality Management & Global Third-Party Audits",
      body: "Led by Sr. Director Mr. Rajesh Yadav (M.Sc. Analytical Chemistry, Certified Lead Auditor for ISO 9001 & ISO 17025, 25+ years experience), Synthlectual delivers QMS governance, data integrity remediation, and external regulatory audits worldwide.",
      sections: [
        {
          heading: "Regulatory Frameworks & Credentials",
          bullets: [
            "Regulatory Readiness: USFDA, EDQM, EUGMP (QP/CHMP EMA), TGA, MHRA, WHO, ISO 9001 & ISO 17025:2015",
            "Technical Assessor of ISO 17025:2015 for ACCB; FDA Approved Chemist in Chemical & Instrumental testing",
            "100+ external audits executed across India, China, Italy, Europe, US, Canada, Mexico, Japan (PMDA), Iran, Korea & Africa",
          ],
        },
        {
          heading: "Audit & QMS Scope",
          bullets: [
            "Third-Party Audits for API plants, formulation units, starting materials, intermediates, contract labs & warehouses",
            "Data Integrity & traceability, Data Governance & Computer System Validation (CSV)",
            "Deviation, OOS, OOT, Change Control & CAPA investigations and troubleshooting",
          ],
        },
      ],
      action: "open-contact",
      actionLabel: "Schedule a Quality Audit",
      followUps: [
        "MPCB & CPCB statutory compliance",
        "Chemical engineering & clean room validation",
        "Contact Pune & Thane offices",
      ],
    }),
  },
  {
    id: "mpcb-cpcb",
    keywords: [
      "mpcb",
      "cpcb",
      "pollution",
      "cte",
      "cto",
      "cccr",
      "epr",
      "consent",
      "retired officer",
      "board",
      "establish",
      "operate",
    ],
    weight: 4,
    build: () => ({
      title: "MPCB & CPCB Statutory Permissions",
      body: "Guided by our Senior Advisor (Senior-most Retired Maharashtra Pollution Control Board Officer, associated since 2026), Synthlectual executes State & Central Pollution Control Board permissions with complete clarity and timeline adherence.",
      highlights: [
        "Consent to Establish (CTE) & Consent to Operate (CTO)",
        "CCCR & EPR (Extended Producer Responsibility) registrations & compliance filings",
        "Rule-9 hazardous & other waste permissions",
        "Direct coordination with EC (Environmental Clearance), ETP/STP schemes & DISH/PESO filings",
      ],
      action: "open-contact",
      actionLabel: "Get MPCB / CPCB Support",
      followUps: [
        "Environmental Clearance (EC) & ETP/STP",
        "DISH & PESO licensing",
        "Pune & Thane Offices & Phone",
      ],
    }),
  },
  {
    id: "dish-peso",
    keywords: [
      "dish",
      "peso",
      "solvent",
      "petroleum",
      "storage",
      "license",
      "plan approval",
      "fire noc",
      "noc",
      "safety",
      "hazop",
      "hira",
      "apte",
      "ghangale",
      "jagtap",
      "explosive",
      "gas",
      "amendment",
      "renewal",
      "factory act",
      "factories act",
      "emergency",
    ],
    weight: 4,
    build: () => ({
      title: "DISH, PESO Licensing, HAZOP/HIRA & Factories Act Safety",
      body: "Our Statutory Liaison & Safety team handles end-to-end industrial plan approvals, petroleum/solvent Class-A/B/C storage permissions, safety audits under the Factories Act 1948, and local authority NOCs.",
      sections: [
        {
          heading: "Dedicated Statutory & Safety Specialists",
          bullets: [
            "Mr. Sanjay Apte (30 Years — 15 professional + 15 freelance): Senior DISH & PESO Liaison Consultant (since 2021).",
            "Mr. Prashant Ghangale (10+ Years, 5+ directly with authorities): DISH & PESO Licenses, Safety Audits, HAZOP & HIRA Execution (since 2023).",
            "Mr. Sonal Jagtap (since 2022): Petroleum & Class-A/B/C Solvent Storage, Gas Storage & Local Authority NOCs.",
            "Dr. Shashikant Kadam: Specialist DISH & PESO consultant across API, fine chemicals, agrochemicals, dyes, sugar/distilleries & mining.",
          ],
        },
        {
          heading: "Permits, Studies & NOCs Covered",
          bullets: [
            "DISH Plan Approvals, Factory Licenses, Amendments & Renewals",
            "Safety Audits (Factories Act 1948), HAZOP, HIRA, Chemical Compatibility Reports, Risk Assessment & On-site/Off-site Emergency Plans",
            "Local NOCs: Fire Department, MSEDCL, Tree, Storm Water, Drainage, Health, PWD, Gram Panchayat, Irrigation, Forest & Highway",
          ],
        },
      ],
      action: "open-contact",
      actionLabel: "Start Statutory Approval",
      followUps: [
        "MPCB & CPCB (CTE / CTO / EPR)",
        "Chemical engineering & statutory drawings",
        "Speak with our Thane / Pune office",
      ],
    }),
  },
  {
    id: "environment",
    keywords: [
      "environment",
      "environmental",
      "ec",
      "eia",
      "nipl",
      "etp",
      "stp",
      "effluent",
      "sewage",
      "water footprint",
      "carbon",
      "lca",
      "ashrae",
      "energy audit",
      "cgwa",
      "universe enviro",
      "yewale",
      "adhikrao",
      "soil",
      "compost",
      "forest",
      "rule-9",
      "rule 9",
      "14064",
    ],
    weight: 3,
    build: () => {
      const envDiv = associateDivisions.find((d) => d.id === "environmental");
      return {
        title: "Environmental Consulting — Universe Enviro ('From Soil To Soil')",
        body: "Founded in 2017 by QCI Accredited EIA Coordinator Dr. Adhikrao Yewale (M.Sc. Envi. Sc., Ph.D., 20 years experience), Universe Enviro brings a 9-member unit (4 technical staff including BE Chemical engineers Prajakta & Pallavi Shinde, 3 Field Area Experts, and 2 management leaders) delivering full EIA, clearance, ETP/STP, and carbon studies.",
        sections: [
          {
            heading: "Environmental Services & Clearances",
            bullets: envDiv?.serviceBullets ?? [],
          },
          {
            heading: "Universe Enviro Core Technical Team",
            bullets: envDiv?.staffRoster ?? [],
          },
        ],
        action: "open-contact",
        actionLabel: "Consult Universe Enviro Team",
        followUps: [
          "MPCB & CPCB (CTE / CTO / EPR)",
          "Chemical Engineering & Plant Design",
          "Clients served across pharma & chemicals",
        ],
      };
    },
  },
  {
    id: "sourcing",
    keywords: ["sourcing", "raw material", "supply", "vendor", "procurement"],
    weight: 3,
    build: () => ({
      title: "Raw Materials Sourcing & Supply Chain Vetting",
      body: "Synthlectual supports strategic sourcing and supply of APIs, intermediates, and specialty chemical raw materials, integrating technical chemistry vetting with third-party vendor quality audits.",
      highlights: [
        "Vendor qualification & regulatory audit verification",
        "Cost reduction & alternative route raw material sourcing",
      ],
      action: "open-contact",
      actionLabel: "Discuss Sourcing Needs",
      followUps: [
        "API Process R&D & Tech Transfer",
        "Third-party vendor quality audits",
      ],
    }),
  },
  {
    id: "clients",
    keywords: [
      "client",
      "clients",
      "customer",
      "customers",
      "piramal",
      "polypeptide",
      "olon",
      "mankind",
      "galaxy",
      "balaji",
      "arab api",
      "ecogreen",
      "sagitta",
      "portfolio",
      "companies",
    ],
    weight: 3,
    build: () => ({
      title: `Our Valuable Clients (${clients.length} Industry Leaders)`,
      body: `Synthlectual Laboratories serves ${clients.length} featured pharmaceutical, API, specialty chemical, and industrial clients across R&D tech transfer, quality audits, statutory approvals, environment, and engineering.`,
      sections: [
        {
          heading: "Featured Clients Portfolio",
          bullets: [
            clients.slice(0, 17).map((c) => c.name).join(" · "),
            clients.slice(17).map((c) => c.name).join(" · "),
          ],
        },
        {
          heading: "Executed Site Domains",
          bullets: executedProjects.map((p) => `${p.title} (${p.tag})`),
        },
      ],
      action: "goto-clients",
      actionLabel: "View All 33 Clients",
      followUps: [
        "Chemical Engineering & Plant Design",
        "Book a consultation with Synthlectual",
      ],
    }),
  },
  {
    id: "associates-team",
    keywords: ["team", "associate", "associates", "expert", "experts", "founder", "staff", "people", "who"],
    weight: 2,
    build: () => ({
      title: "Leadership & Multidisciplinary Associates (16+ Specialists)",
      body: `Synthlectual Laboratories connects ${associateDivisions.length} core consulting divisions led by industry veterans across chemistry, quality, statutory liaison, environment, and engineering:`,
      sections: associateDivisions.map((d) => ({
        heading: `${d.division} (${d.experienceTag})`,
        bullets: d.associates.map((a) => `${a.name} — ${a.role} (${a.experience})`),
      })),
      action: "goto-associates",
      actionLabel: "Explore All Associates",
      followUps: [
        "Chemical Engineering & Entech Solutions",
        "Dr. Shashikant Kadam & R&D background",
        "Universe Enviro team",
      ],
    }),
  },
  {
    id: "contact-offices-legal",
    keywords: [
      "contact",
      "office",
      "offices",
      "address",
      "location",
      "where",
      "pune",
      "thane",
      "phone",
      "call",
      "email",
      "mail",
      "gst",
      "udyam",
      "msme",
      "legal",
      "registration",
      "certificate",
      "price",
      "quote",
      "consult",
      "book",
      "meeting",
    ],
    weight: 3,
    build: () => ({
      title: "Offices, Direct Contact & MSME Legal Details",
      body: `Reach ${COMPANY_INFO.name} directly at ${COMPANY_INFO.phone} or ${COMPANY_INFO.email}. Below are our registered office addresses and statutory details:`,
      sections: [
        {
          heading: "Office Locations",
          bullets: COMPANY_INFO.offices.map(
            (o) => `${o.name}: ${o.contactPerson} — ${o.address}`
          ),
        },
        {
          heading: "Legal & MSME Registration",
          bullets: COMPANY_INFO.legal.map((l) => `${l.label}: ${l.value}`),
        },
        {
          heading: "Core Values & Strengths",
          bullets: [
            `Strengths: ${COMPANY_INFO.strengths.join(", ")}`,
            `Values: ${COMPANY_INFO.values.join(", ")}`,
          ],
        },
      ],
      action: "open-contact",
      actionLabel: "Send Instant Enquiry",
      followUps: [
        "Chemical Engineering & Plant Design",
        "MPCB & CPCB permissions",
        "DISH & PESO licensing",
      ],
    }),
  },
];

export function generateSupportReply(userQuery: string): BotReply {
  const normalized = userQuery.toLowerCase().trim();
  if (!normalized) {
    return RULES[2].build(userQuery);
  }

  let bestRule: IntentRule | null = null;
  let bestScore = 0;

  for (const rule of RULES) {
    let score = 0;
    const weight = rule.weight ?? 1;
    for (const kw of rule.keywords) {
      if (normalized.includes(kw)) {
        score += weight * (kw.includes(" ") ? 2.8 : 1);
      }
    }
    if (score > bestScore) {
      bestScore = score;
      bestRule = rule;
    }
  }

  if (bestRule && bestScore > 0) {
    return bestRule.build(userQuery);
  }

  // Secondary fuzzy scan across all FAQs
  const tokens = normalized.split(/\s+/).filter((t) => t.length > 3);
  if (tokens.length > 0) {
    const allFaqItems = Object.values(faqs).flat();
    for (const faq of allFaqItems) {
      const hay = `${faq.question} ${faq.paragraphs.join(" ")}`.toLowerCase();
      if (tokens.some((t) => hay.includes(t))) {
        return {
          title: faq.question,
          body: faq.paragraphs.join(" "),
          action: "open-contact",
          actionLabel: "Ask Our Consulting Team",
          followUps: [
            "Chemical Engineering & Plant Design",
            "Complete Services & Company Overview",
            "Pune & Thane Offices & GST/UDYAM",
          ],
        };
      }
    }
  }

  return {
    title: "Complete Synthlectual Consulting Directory",
    body: `Here is how Synthlectual Laboratories can assist with "${userQuery.trim()}". We combine Chemistry & R&D, Chemical & Plant Engineering (Entech Solutions), Quality Audits, MPCB/CPCB, DISH & PESO Licensing, and Environmental Consulting (Universe Enviro) under one roof:`,
    sections: [
      {
        heading: "Key Capabilities & Contacts",
        bullets: [
          "Chemical Engineering & Plant Design: Greenfield masterplans, 3D reactor/piping CAD, equipment fabrication, HVAC, cleanrooms, electrical & architecture.",
          "Process R&D & Tech Transfer: 25+ yrs experience, 11 API patents, QbD, VSM & cost optimization.",
          "Quality & Regulatory: 100+ audits across USFDA, EDQM, EUGMP, TGA, MHRA, WHO, ISO 9001 & 17025.",
          "Statutory & Environment: MPCB/CPCB (CTE/CTO/EPR), DISH/PESO, HAZOP/HIRA, EC, ETP/STP & Carbon Footprint.",
          `Direct Line: ${COMPANY_INFO.phone} · Email: ${COMPANY_INFO.email} · Pune & Thane Offices`,
        ],
      },
    ],
    action: "open-contact",
    actionLabel: "Send Specific Requirement",
    followUps: [
      "Chemical Engineering & Plant Design",
      "API Process R&D & Tech Transfer",
      "USFDA, EDQM & EUGMP Audits",
      "MPCB, CPCB, DISH & PESO Approvals",
    ],
  };
}
