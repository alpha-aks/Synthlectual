import { useEffect, useRef, useState, type FormEvent } from "react";
import { Icon } from "@iconify/react";
import { ASSETS, COMPANY_INFO } from "../data/synthlectualData";
import { LiquidGlassArrow } from "./LiquidGlassArrow";

interface ContactSectionProps {
  dialogOpen: boolean;
  onOpenDialog: () => void;
  onCloseDialog: () => void;
  hideBanner?: boolean;
}

export function ContactSection({
  dialogOpen,
  onOpenDialog,
  onCloseDialog,
  hideBanner = false,
}: ContactSectionProps) {
  const [submitted, setSubmitted] = useState(false);
  const [topic, setTopic] = useState("Process Development & Tech Transfer");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (dialogOpen && !dialog.open) {
      setSubmitted(false);
      dialog.showModal();
    } else if (!dialogOpen && dialog.open) {
      dialog.close();
    }
  }, [dialogOpen]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <>
      {!hideBanner && (
        <section
          id="contact"
          aria-label="Contact"
          className="relative min-h-[620px] h-[82vh] md:h-[900px] overflow-hidden bg-accent text-foreground"
        >
      <img
        src={ASSETS.contactBg}
        alt="Industrial instrumentation and stainless steel piping engineered by Entech Solutions"
        loading="lazy"
        className="absolute inset-0 h-full w-full object-cover object-center"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-accent via-accent/65 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-56 bg-gradient-to-t from-accent via-accent/75 to-transparent" />

      <h2
        id="cta-h"
        className="absolute left-6 right-6 top-28 sm:top-44 md:top-[338px] font-heading text-4xl md:text-6xl font-light leading-[1.15] md:leading-[1.22] tracking-[-0.06em]"
      >
        <span className="block">Thanks!</span>
        <span className="block">Let’s get started…</span>
      </h2>

      <p className="absolute bottom-28 md:bottom-9 left-6 right-6 md:right-auto max-w-[380px] text-xs leading-[1.5] tracking-[-0.02em]">
        {COMPANY_INFO.tagline}. Connect with our Pune and Thane offices across process chemistry,
        quality audits, MPCB/CPCB, DISH &amp; PESO compliance, environmental clearance, and turnkey
        engineering.
      </p>

      <button
        type="button"
        onClick={onOpenDialog}
        className="group absolute bottom-6 md:bottom-9 left-6 md:left-auto md:right-6 flex h-[69px] w-[calc(100%-3rem)] md:w-[320px] items-center justify-between bg-primary px-5 text-sm text-primary-foreground hover:brightness-110 transition-all cursor-pointer"
      >
        <span>Work with Us</span>
        <LiquidGlassArrow direction="right" size="sm" />
      </button>
        </section>
      )}

      {/* Work with Us Inquiry Dialog */}
      <dialog
        ref={dialogRef}
        onClose={onCloseDialog}
        onClick={(e) => {
          if (e.target === dialogRef.current) onCloseDialog();
        }}
        aria-labelledby="contact-dialog-title"
        className="m-auto w-[min(92vw,540px)] rounded-sm border border-border/35 bg-background p-6 text-foreground shadow-2xl"
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
              {COMPANY_INFO.name}
            </p>
            <h3 id="contact-dialog-title" className="mt-1 font-heading text-2xl font-normal">
              Work with Us
            </h3>
          </div>
          <button
            type="button"
            onClick={onCloseDialog}
            aria-label="Close contact form"
            className="flex size-8 items-center justify-center border border-border/30 hover:bg-secondary cursor-pointer"
          >
            <Icon icon="lucide:x" className="size-4" />
          </button>
        </div>

        {submitted ? (
          <div className="mt-6 space-y-4 border-t border-border/20 pt-5 text-xs leading-relaxed">
            <div className="flex items-center gap-2 text-primary font-medium text-sm">
              <Icon icon="lucide:check-circle" className="size-5" />
              <span>Enquiry prepared for {topic}</span>
            </div>
            <p className="text-muted-foreground">
              Thank you{name ? `, ${name}` : ""}. You can reach our consulting desk directly at{" "}
              <a href="mailto:synthlectual@gmail.com" className="text-foreground underline">
                synthlectual@gmail.com
              </a>{" "}
              or{" "}
              <a href="tel:+918511120808" className="text-foreground underline">
                {COMPANY_INFO.phone}
              </a>
              .
            </p>
            <div className="flex justify-end gap-3 pt-2">
              <a
                href={`mailto:synthlectual@gmail.com?subject=${encodeURIComponent(
                  topic
                )}&body=${encodeURIComponent(`From: ${name} (${email})\n\n${message}`)}`}
                className="border border-border/40 px-4 py-2 text-xs hover:bg-secondary"
              >
                Open in Mail App
              </a>
              <button
                type="button"
                onClick={onCloseDialog}
                className="bg-primary px-4 py-2 text-xs text-primary-foreground cursor-pointer"
              >
                Done
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-5 space-y-4 text-xs">
            <div>
              <label htmlFor="enquiry-topic" className="block mb-1.5 text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
                Consulting Division
              </label>
              <select
                id="enquiry-topic"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                className="w-full border border-border/35 bg-secondary px-3 py-2.5 text-xs text-foreground"
              >
                <option>Process Development &amp; Tech Transfer</option>
                <option>Quality Management &amp; Global Audits</option>
                <option>MPCB / CPCB (CTE, CTO, CCCR &amp; EPR)</option>
                <option>DISH &amp; PESO Licensing / HAZOP</option>
                <option>Environmental Consulting (EC, ETP, Rule-9, LCA)</option>
                <option>Engineering Design &amp; Process Equipment</option>
              </select>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label htmlFor="enquiry-name" className="block mb-1.5 text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
                  Name
                </label>
                <input
                  id="enquiry-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  className="w-full border border-border/35 bg-secondary px-3 py-2.5 text-xs text-foreground placeholder:text-muted-foreground"
                />
              </div>
              <div>
                <label htmlFor="enquiry-email" className="block mb-1.5 text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
                  Email
                </label>
                <input
                  id="enquiry-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@company.com"
                  className="w-full border border-border/35 bg-secondary px-3 py-2.5 text-xs text-foreground placeholder:text-muted-foreground"
                />
              </div>
            </div>

            <div>
              <label htmlFor="enquiry-msg" className="block mb-1.5 text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
                Message
              </label>
              <textarea
                id="enquiry-msg"
                rows={4}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Share your API, audit, regulatory, environmental, or plant engineering scope..."
                className="w-full border border-border/35 bg-secondary px-3 py-2.5 text-xs text-foreground placeholder:text-muted-foreground"
              />
            </div>

            <div className="flex items-center justify-between pt-2">
              <span className="text-[11px] text-muted-foreground">
                {COMPANY_INFO.address}
              </span>
              <button
                type="submit"
                className="bg-primary px-5 py-2.5 text-xs text-primary-foreground hover:brightness-110 cursor-pointer"
              >
                Send Enquiry
              </button>
            </div>
          </form>
        )}
      </dialog>
    </>
  );
}
