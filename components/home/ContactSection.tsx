"use client";

import { useState } from "react";
import { ArrowRight, Phone, Mail, MapPin, MessageCircle } from "lucide-react";
import { COMPANY } from "@/lib/constants";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { trackEvent } from "@/lib/analytics";
import Link from "next/link";
import { FreeAuditButton } from "@/components/ui/FreeAuditButton";

const inputClass =
  "w-full rounded-2xl px-4 py-3 text-sm focus:ring-2 focus:ring-blue-500/20 outline-none transition-all"
  + " bg-white/40 backdrop-blur-md border border-white/50 focus:border-blue-400 focus:bg-white/60";

const CONTACT_METHODS = [
  { Icon: Phone,         label: "Call Us",   value: COMPANY.phone,        sub: "Open 24 hours, 7 days a week" },
  { Icon: Mail,          label: "Email",     value: COMPANY.email,        sub: "Reply within 2 business hours" },
  { Icon: MessageCircle, label: "WhatsApp",  value: COMPANY.phone,        sub: "Quick queries"     },
  { Icon: MapPin,        label: "Office",    value: COMPANY.address,      sub: "Schedule a visit"  },
];

export function ContactSection() {
  const [form, setForm] = useState({
    firstName: "", lastName: "", email: "", company: "",
    phone: "", service: "", requirements: "",
  });
  const [website, setWebsite] = useState(""); // honeypot
  const [formRenderedAt] = useState(() => Date.now());
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  return (
    <section id="contact" className="relative py-10 lg:py-14 overflow-hidden" aria-labelledby="contact-title">
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">

        {/* Header */}
        <div className="mb-6 sm:mb-8">
          <SectionLabel>Get In Touch</SectionLabel>
          <h2
            id="contact-title"
            className="font-display font-extrabold text-gray-900 tracking-tight mt-3"
            style={{ fontSize: "clamp(1.9rem, 3.5vw, 2.8rem)" }}
          >
            Let&apos;s Build{" "}
            <span className="text-transparent bg-clip-text" style={{ backgroundImage: "linear-gradient(135deg, #5C0F26, #E8435A)" }}>
              Your Next AI Solution
            </span>
          </h2>
          <p className="mt-3 text-base text-gray-500 max-w-2xl leading-relaxed">
            Tell us which task eats up your team&apos;s week. In a free AI audit, we&apos;ll show you what we&apos;d build, how long it would take and what it would cost.
          </p>
          <div className="mt-6 flex flex-col sm:flex-row gap-3 sm:gap-4">
            <FreeAuditButton
              source="Homepage Closing CTA - Free AI Audit Popup"
              className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-full px-8 py-4 text-sm font-bold text-white shadow-md transition-all duration-200 hover:scale-105"
              style={{ background: "linear-gradient(135deg, #5C0F26 0%, #E8435A 100%)", boxShadow: "0 8px 24px rgba(92, 15, 38, 0.25)" }}
            >
              Book a Free AI Audit <ArrowRight size={16} />
            </FreeAuditButton>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-gray-200 bg-white/80 px-8 py-4 text-sm font-semibold text-gray-700 backdrop-blur-md transition-all duration-200 hover:border-gray-400 hover:bg-white hover:text-gray-900"
            >
              Speak to an AI Expert
            </Link>
          </div>
          <p className="mt-4 text-sm text-gray-500">We reply within 2 business hours.</p>
        </div>

        {/* Contact methods + form */}
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-start">

          {/* Left — contact methods */}
          <div>
            <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-4">Other Ways to Reach Us</p>
            <div className="flex flex-col gap-3">
              {CONTACT_METHODS.map(({ Icon, label, value, sub }) => (
                <div key={label} className="glass-card flex items-center gap-4 p-4 rounded-2xl">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0" style={{ background: "#FDF4F6" }}>
                    <Icon size={17} style={{ color: "#5C0F26" }} />
                  </div>
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400">{label}</p>
                    <p className="text-sm font-semibold text-gray-900 leading-tight">{value}</p>
                    <p className="text-[10px] text-gray-400 mt-0.5">{sub}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right — secondary form */}
          {submitted ? (
            <div className="flex flex-col items-center justify-center text-center py-20 rounded-3xl glass-panel-strong">
              <div className="w-16 h-16 rounded-full flex items-center justify-center mb-5" style={{ background: "#FDF4F6" }}>
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#1D4ED8" strokeWidth="2.5">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
              </div>
              <h3 className="font-display font-extrabold text-xl text-gray-900 mb-2">Inquiry Received!</h3>
              <p className="text-gray-500 text-sm">We'll get back to you within 2 business hours.</p>
            </div>
          ) : (
            <form
              className="glass-panel-strong rounded-3xl p-5 sm:p-8"
              onSubmit={async (e) => {
                e.preventDefault();
                setSubmitting(true);
                setError("");
                try {
                  const res = await fetch("/api/contact", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ ...form, source: "Homepage Contact Section", website, formRenderedAt }),
                  });
                  if (!res.ok) throw new Error("Request failed");
                  trackEvent("contact_form_submit", { form_location: "home_contact_section" });
                  setSubmitted(true);
                } catch {
                  setError("Something went wrong. Please try again or call us directly.");
                } finally {
                  setSubmitting(false);
                }
              }}
            >
              {/* Honeypot — hidden from real users, bots tend to fill every field */}
              <input
                type="text"
                name="website"
                value={website}
                onChange={(e) => setWebsite(e.target.value)}
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                className="absolute -left-[9999px] w-px h-px opacity-0"
              />

              <h3 className="font-display font-extrabold text-lg text-gray-900 mb-5">Or send us a message</h3>

              <div className="grid grid-cols-2 gap-4 mb-4">
                <div>
                  <label htmlFor="contact-first-name" className="block text-xs font-semibold text-gray-600 mb-1.5">First Name *</label>
                  <input
                    id="contact-first-name"
                    name="firstName"
                    type="text"
                    required
                    autoComplete="given-name"
                    className={inputClass}
                    placeholder="John"
                    value={form.firstName}
                    onChange={(e) => setForm({ ...form, firstName: e.target.value })}
                  />
                </div>
                <div>
                  <label htmlFor="contact-last-name" className="block text-xs font-semibold text-gray-600 mb-1.5">Last Name *</label>
                  <input
                    id="contact-last-name"
                    name="lastName"
                    type="text"
                    required
                    autoComplete="family-name"
                    className={inputClass}
                    placeholder="Doe"
                    value={form.lastName}
                    onChange={(e) => setForm({ ...form, lastName: e.target.value })}
                  />
                </div>
              </div>

              {[
                { label: "Work Email *",    key: "email",   type: "email", placeholder: "john@company.com", auto: "email" },
                { label: "Company Name *",  key: "company", type: "text",  placeholder: "Your company",      auto: "organization" },
                { label: "Phone Number",    key: "phone",   type: "tel",   placeholder: "Phone number",      auto: "tel" },
              ].map(({ label, key, type, placeholder, auto }) => (
                <div key={key} className="mb-4">
                  <label htmlFor={`contact-${key}`} className="block text-xs font-semibold text-gray-600 mb-1.5">{label}</label>
                  <input
                    id={`contact-${key}`}
                    name={key}
                    type={type}
                    required={label.includes("*")}
                    autoComplete={auto}
                    className={inputClass}
                    placeholder={placeholder}
                    inputMode={key === "phone" ? "numeric" : undefined}
                    value={form[key as keyof typeof form] as string}
                    onChange={(e) => {
                      const val = key === "phone" ? e.target.value.replace(/\D/g, "") : e.target.value;
                      setForm({ ...form, [key]: val });
                    }}
                  />
                </div>
              ))}

              <div className="mb-4">
                <label htmlFor="contact-service" className="block text-xs font-semibold text-gray-600 mb-1.5">Service Required *</label>
                <select
                  id="contact-service"
                  name="service"
                  required
                  className={inputClass}
                  value={form.service}
                  onChange={(e) => setForm({ ...form, service: e.target.value })}
                >
                  <option value="">Select a service</option>
                  {["AI Audit","Custom AI Agents","AI Automation","AI Training & Workshops","Enterprise Infrastructure","End User Computing","Networking & CCTV","Cloud Solutions","AMC","Multiple Services"].map((s) => (
                    <option key={s}>{s}</option>
                  ))}
                </select>
              </div>

              <div className="mb-5">
                <label className="block text-xs font-semibold text-gray-600 mb-1.5">Requirements *</label>
                <textarea required rows={4} className={`${inputClass} resize-none`}
                  placeholder="Describe what you need, your current setup, and your goals..."
                  value={form.requirements} onChange={(e) => setForm({ ...form, requirements: e.target.value })} />
              </div>

              {error && <p className="text-sm text-red-600 mb-4">{error}</p>}

              <button
                type="submit"
                disabled={submitting}
                className="w-full flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl text-sm font-semibold text-white transition-all duration-200 hover:opacity-90 disabled:opacity-60"
                style={{ background: "#5C0F26" }}
              >
                {submitting ? "Sending..." : "Send Inquiry"} <ArrowRight size={15} />
              </button>
            </form>
          )}
        </div>

      </div>
    </section>
  );
}
