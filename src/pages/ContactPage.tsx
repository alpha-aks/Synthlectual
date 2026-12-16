import { useState, type FormEvent } from "react";
import { Icon } from "@iconify/react";
import { ASSETS, COMPANY_INFO, services } from "../data/synthlectualData";

interface ContactPageProps {
  onNavigate: (to: string) => void;
}

const CONTACT_TOPICS = [
  "API Process R&D & Technology Transfer",
  "Quality Management & Global Audits (USFDA, EDQM, EUGMP, ISO)",
  "MPCB & CPCB Permissions (CTE, CTO, CCCR & EPR)",
  "DISH & PESO Licensing, HAZOP, HIRA & Local NOCs",
  "Environmental Clearance (EC, ETP/STP, LCA & Carbon Footprint)",
  "Engineering Design & Greenfield Execution (Entech Solutions)",
  "Raw Material Sourcing & Supply",
  ...services
    .map((s) => s.title)
    .filter(
      (t) =>
        ![
          "Quality & Regulatory",
          "MPCB & CPCB",
          "DISH & PESO Approval / License",
          "Environmental Consulting",
          "R&D & Technology Transfer",
          "Sourcing",
          "Engineering Design",
        ].includes(t)
    ),
];

export function ContactPage({ onNavigate }: ContactPageProps) {
  const [submitted, setSubmitted] = useState(false);
  const [topic, setTopic] = useState(CONTACT_TOPICS[0]);
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="flex flex-col min-h-screen bg-white text-[#001d7c]">
      {/* Band 1: Reference Right Hero — Rounded Cutout Photo Banner + Bold "CONTACT US" + Scroll Arrow */}
      <section
        aria-labelledby="contact-hero-heading"
        className="bg-white pt-24 pb-4 md:pt-28 md:pb-6 px-6"
      >
        <div className="mx-auto max-w-5xl">
          {/* Rounded Visual Banner with Architectural Cutout Notch */}
          <div className="relative overflow-hidden rounded-2xl bg-[#001d7c] h-[230px] sm:h-[290px] md:h-[330px] flex items-center justify-center">
            <img
              src={ASSETS.contactBg}
              alt="Industrial process piping and consulting facilities"
              className="absolute inset-0 h-full w-full object-cover object-center opacity-55"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#001d7c]/85 via-[#07216b]/55 to-[#001d7c]/65"
            />

            {/* Top-right stepped notch cutout matching Thrilliz reference */}
            <div
              aria-hidden="true"
              className="hidden sm:block absolute top-0 right-0 h-7 w-40 rounded-bl-2xl bg-white"
            />

            {/* Giant Bold Display Label */}
            <span className="relative z-10 font-heading text-4xl sm:text-6xl md:text-7xl font-bold tracking-[0.06em] text-white uppercase select-none drop-shadow-sm">
              CONTACT US
            </span>

            {/* Bottom-right Scroll-Down Circle Arrow */}
            <a
              href="#contact-form"
              aria-label="Scroll to contact form"
              className="absolute bottom-4 right-4 z-20 flex size-11 items-center justify-center rounded-full border border-white/75 bg-white/10 text-white backdrop-blur-sm hover:bg-white hover:text-[#001d7c] transition-colors"
            >
              <Icon icon="lucide:arrow-down" className="size-5" />
            </a>
          </div>

          <h1
            id="contact-hero-heading"
            className="mt-6 font-heading text-3xl sm:text-5xl md:text-[54px] font-semibold leading-[1.08] tracking-tight text-[#001d7c]"
          >
            <span className="block">Connect with Synthlectual</span>
            <span className="block text-[#0b5cff]">
              Across Chemistry, Compliance &amp; Engineering
            </span>
          </h1>
        </div>
      </section>

      {/* Band 2: "Get to Know" 2x2 Key Cards + Intro Copy */}
      <section aria-label="Consulting overview and quick metrics" className="bg-white pt-2 pb-10 px-6">
        <div className="mx-auto max-w-5xl">
          <div className="flex items-center gap-2 text-xs font-medium text-[#0b5cff] mb-2">
            <span className="size-2 rounded-full bg-[#0b5cff]" aria-hidden="true" />
            <span>Direct Consulting Access</span>
          </div>
          <h2 className="font-heading text-2xl sm:text-3xl font-medium text-[#001d7c] mb-5">
            Get in Touch With Our Team
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* 2x2 Verified Stat Cards */}
            <div className="lg:col-span-6 grid grid-cols-2 gap-3.5">
              <div className="rounded-xl border border-slate-200/80 bg-slate-50 p-5">
                <p className="font-heading text-3xl font-semibold text-[#001d7c]">25+ Yrs</p>
                <p className="mt-1 text-xs text-slate-600">
                  Founder API Process R&amp;D &amp; Tech Transfer Experience
                </p>
              </div>
              <div className="rounded-xl border border-slate-200/80 bg-slate-50 p-5">
                <p className="font-heading text-3xl font-semibold text-[#001d7c]">100+</p>
                <p className="mt-1 text-xs text-slate-600">
                  Global Regulatory &amp; Customer Audits Conducted
                </p>
              </div>
              <div className="rounded-xl border border-slate-200/80 bg-slate-50 p-5">
                <p className="font-heading text-3xl font-semibold text-[#001d7c]">2 Offices</p>
                <p className="mt-1 text-xs text-slate-600">
                  Pune (Sinhgad Rd) &amp; Thane (W), Maharashtra
                </p>
              </div>
              <div className="rounded-xl border border-slate-200/80 bg-slate-50 p-5">
                <p className="font-heading text-3xl font-semibold text-[#001d7c]">16+</p>
                <p className="mt-1 text-xs text-slate-600">
                  Specialists Across Chemistry, Statutory, Environment &amp; Engineering
                </p>
              </div>
            </div>

            {/* Right Narrative + Quick Direct Links */}
            <div className="lg:col-span-6 space-y-4">
              <p className="text-lg sm:text-xl font-medium leading-snug text-[#001d7c]">
                One multidisciplinary consulting partner from bench synthesis to greenfield plant execution.
              </p>
              <p className="text-sm leading-relaxed text-slate-600">
                Whether you require API scale-up &amp; patent-backed process optimization, USFDA/EDQM
                audit readiness, MPCB/CPCB consents, DISH &amp; PESO solvent licensing, turnkey ETP/STP
                &amp; environmental clearances, or full facility engineering, our team responds promptly.
              </p>

              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href={`tel:${COMPANY_INFO.phone.replace(/\s+/g, "")}`}
                  className="inline-flex items-center gap-2 rounded-full bg-[#0b5cff] px-5 py-2.5 text-xs font-medium text-white hover:bg-[#0046d5] transition-colors"
                >
                  <Icon icon="lucide:phone" className="size-3.5" />
                  <span>{COMPANY_INFO.phone}</span>
                </a>
                <a
                  href={`mailto:${COMPANY_INFO.email}`}
                  className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-5 py-2.5 text-xs font-medium text-[#001d7c] hover:bg-slate-50 transition-colors"
                >
                  <Icon icon="lucide:mail" className="size-3.5 text-[#0b5cff]" />
                  <span>{COMPANY_INFO.email}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Band 3: Full Interactive Contact Form + Offices & MSME Legal Details */}
      <section
        id="contact-form"
        aria-labelledby="contact-form-heading"
        className="bg-slate-50/75 border-t border-slate-200 py-14 md:py-20 px-6 flex-1"
      >
        <div className="mx-auto max-w-5xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left 7 Cols: Inquiry Form */}
          <div className="lg:col-span-7 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm">
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#0b5cff]">
              Project &amp; Compliance Enquiry
            </p>
            <h2
              id="contact-form-heading"
              className="mt-1 font-heading text-2xl sm:text-3xl font-medium text-[#001d7c]"
            >
              Send Us a Message
            </h2>

            {submitted ? (
              <div className="mt-6 rounded-xl border border-[#0b5cff]/30 bg-[#dbeafe]/35 p-6 space-y-4">
                <div className="flex items-center gap-2.5 text-[#001d7c]">
                  <Icon icon="lucide:check-circle-2" className="size-6 text-[#0b5cff]" />
                  <h3 className="text-base font-semibold">Enquiry Prepared Successfully</h3>
                </div>
                <p className="text-sm leading-relaxed text-slate-700">
                  Thank you{name ? `, ${name}` : ""}. Your inquiry regarding{" "}
                  <strong className="text-[#001d7c]">{topic}</strong> has been logged for our
                  Pune &amp; Thane consulting teams.
                </p>
                <div className="flex flex-wrap gap-3 pt-1">
                  <a
                    href={`mailto:${COMPANY_INFO.email}?subject=${encodeURIComponent(
                      `Enquiry: ${topic} — ${name || "Synthlectual Website"}`
                    )}&body=${encodeURIComponent(
                      `Name: ${name}\nCompany: ${company}\nPhone: ${phone}\nEmail: ${email}\n\n${message}`
                    )}`}
                    className="inline-flex items-center gap-2 rounded-sm bg-[#0b5cff] px-4 py-2.5 text-xs font-medium text-white hover:bg-[#0046d5] transition-colors"
                  >
                    <Icon icon="lucide:send" className="size-3.5" />
                    <span>Open in Email App</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setMessage("");
                    }}
                    className="rounded-sm border border-slate-300 bg-white px-4 py-2.5 text-xs font-medium text-[#001d7c] hover:bg-slate-50 cursor-pointer"
                  >
                    Send Another Message
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                <div>
                  <label
                    htmlFor="cp-topic"
                    className="block text-[11px] font-semibold uppercase tracking-[0.12em] text-slate-500 mb-1.5"
                  >
                    Consulting Scope
                  </label>
                  <select
                    id="cp-topic"
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    className="w-full rounded-sm border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#001d7c] focus:outline-none focus:border-[#0b5cff]"
                  >
                    {CONTACT_TOPICS.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="cp-name"
                      className="block text-[11px] font-semibold uppercase tracking-[0.12em] text-slate-500 mb-1.5"
                    >
                      Your Name *
                    </label>
                    <input
                      id="cp-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Full name"
                      className="w-full rounded-sm border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#001d7c] placeholder:text-slate-400 focus:outline-none focus:border-[#0b5cff]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="cp-company"
                      className="block text-[11px] font-semibold uppercase tracking-[0.12em] text-slate-500 mb-1.5"
                    >
                      Company / Organization
                    </label>
                    <input
                      id="cp-company"
                      type="text"
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      placeholder="Pharma / Chemical unit"
                      className="w-full rounded-sm border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#001d7c] placeholder:text-slate-400 focus:outline-none focus:border-[#0b5cff]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="cp-email"
                      className="block text-[11px] font-semibold uppercase tracking-[0.12em] text-slate-500 mb-1.5"
                    >
                      Work Email *
                    </label>
                    <input
                      id="cp-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@company.com"
                      className="w-full rounded-sm border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#001d7c] placeholder:text-slate-400 focus:outline-none focus:border-[#0b5cff]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="cp-phone"
                      className="block text-[11px] font-semibold uppercase tracking-[0.12em] text-slate-500 mb-1.5"
                    >
                      Phone Number
                    </label>
                    <input
                      id="cp-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 ..."
                      className="w-full rounded-sm border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#001d7c] placeholder:text-slate-400 focus:outline-none focus:border-[#0b5cff]"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="cp-msg"
                    className="block text-[11px] font-semibold uppercase tracking-[0.12em] text-slate-500 mb-1.5"
                  >
                    Project / Compliance Details *
                  </label>
                  <textarea
                    id="cp-msg"
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share your API R&D, audit readiness, MPCB/CPCB, DISH/PESO, environmental clearance, or plant engineering scope..."
                    className="w-full rounded-sm border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#001d7c] placeholder:text-slate-400 focus:outline-none focus:border-[#0b5cff]"
                  />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 rounded-full bg-[#0b5cff] px-6 py-3 text-xs font-medium text-white hover:bg-[#0046d5] transition-colors cursor-pointer"
                  >
                    <span>Send Enquiry</span>
                    <Icon icon="lucide:arrow-right" className="size-3.5" />
                  </button>
                  <a
                    href="/support"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate("/support");
                    }}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[#0b5cff] hover:underline"
                  >
                    <Icon icon="lucide:sparkles" className="size-3.5" />
                    <span>Or Ask Synthlectual AI</span>
                  </a>
                </div>
              </form>
            )}
          </div>

          {/* Right 5 Cols: Offices & MSME Legal Credentials */}
          <div className="lg:col-span-5 space-y-5">
            <div className="rounded-2xl bg-[#001d7c] p-6 sm:p-7 text-white">
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#34d399]">
                Office Locations
              </p>
              <h3 className="mt-1 font-heading text-2xl font-normal">
                Pune &amp; Thane Offices
              </h3>

              <div className="mt-5 space-y-4">
                {COMPANY_INFO.offices.map((office) => (
                  <div
                    key={office.name}
                    className="border-t border-white/15 pt-4 text-xs leading-relaxed"
                  >
                    <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-sky-300">
                      {office.name}
                    </p>
                    <p className="mt-1 font-semibold text-white">{office.contactPerson}</p>
                    <p className="mt-0.5 text-white/80">{office.address}</p>
                  </div>
                ))}
              </div>

              <div className="mt-5 border-t border-white/15 pt-4 flex flex-col gap-2 text-xs">
                <a
                  href={`mailto:${COMPANY_INFO.email}`}
                  className="inline-flex items-center gap-2 text-white hover:text-sky-300 transition-colors"
                >
                  <Icon icon="lucide:mail" className="size-4 text-[#34d399]" />
                  <span>{COMPANY_INFO.email}</span>
                </a>
                <a
                  href={`tel:${COMPANY_INFO.phone.replace(/\s+/g, "")}`}
                  className="inline-flex items-center gap-2 text-white hover:text-sky-300 transition-colors"
                >
                  <Icon icon="lucide:phone" className="size-4 text-[#34d399]" />
                  <span>{COMPANY_INFO.phone}</span>
                </a>
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6">
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#0b5cff]">
                Legal &amp; MSME Registration
              </p>
              <dl className="mt-4 divide-y divide-slate-100 text-xs">
                {COMPANY_INFO.legal.map((item) => (
                  <div
                    key={item.label}
                    className="flex items-center justify-between gap-4 py-2.5"
                  >
                    <dt className="text-slate-500">{item.label}</dt>
                    <dd className="font-mono font-medium text-[#001d7c] text-right break-all">
                      {item.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
