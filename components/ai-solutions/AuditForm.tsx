"use client";

import { useState } from "react";
import { trackEvent } from "@/lib/analytics";
import { AIS_CTA } from "@/lib/ai-solutions";

const field =
  "w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-gray-900 outline-none transition-colors placeholder:text-gray-400 focus:border-[#5C0F26] focus:ring-2 focus:ring-[#5C0F26]/15";

/** Closing form: name, work email, company, project, optional phone and the area of interest. Posts to /api/contact. */
export function AuditForm() {
  const [form, setForm] = useState({ name: "", email: "", company: "", project: "", phone: "", interest: "" });
  const [website, setWebsite] = useState(""); // honeypot
  const [renderedAt] = useState(() => Date.now());
  const [state, setState] = useState<"idle" | "sending" | "done">("idle");
  const [error, setError] = useState("");

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setState("sending");
    setError("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name.trim(),
          email: form.email.trim(),
          company: form.company.trim(),
          phone: form.phone.trim(),
          service: form.interest || "AI Audit",
          requirements: form.project.trim() || "Free AI audit request",
          source: "AI Solutions Page Form",
          website,
          formRenderedAt: renderedAt,
        }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || "Request failed");
      }
      trackEvent("contact_form_submit", { form_location: "ai_solutions_page" });
      setState("done");
    } catch (err) {
      setError(err instanceof Error && err.message !== "Request failed" ? err.message : "Something went wrong. Please try again or call us directly.");
      setState("idle");
    }
  };

  if (state === "done") {
    return (
      <div role="status" className="rounded-3xl border border-[#5C0F26]/15 bg-white p-8 text-center shadow-sm">
        <h3 className="font-display text-xl font-bold text-gray-900">Thank you, we have your request.</h3>
        <p className="mt-2 text-sm text-gray-600">An AI engineer will get back to you to scope the first step.</p>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="grid gap-4 rounded-3xl border border-gray-100 bg-white p-6 text-left shadow-[0_20px_50px_rgba(92,15,38,0.10)] sm:grid-cols-2 sm:p-8">
      <label className="block text-sm font-medium text-gray-700">
        Name
        <input required autoComplete="name" value={form.name} onChange={set("name")} className={`${field} mt-1.5`} />
      </label>
      <label className="block text-sm font-medium text-gray-700">
        Work email
        <input required type="email" autoComplete="email" value={form.email} onChange={set("email")} className={`${field} mt-1.5`} />
      </label>
      <label className="block text-sm font-medium text-gray-700">
        Company
        <input required autoComplete="organization" value={form.company} onChange={set("company")} className={`${field} mt-1.5`} />
      </label>
      <label className="block text-sm font-medium text-gray-700">
        Phone <span className="font-normal text-gray-400">(optional)</span>
        <input type="tel" autoComplete="tel" value={form.phone} onChange={set("phone")} className={`${field} mt-1.5`} />
      </label>
      <label className="block text-sm font-medium text-gray-700 sm:col-span-2">
        What are you looking for?
        <select value={form.interest} onChange={set("interest")} className={`${field} mt-1.5`}>
          <option value="">Select an area</option>
          {AIS_CTA.interests.map((i) => (
            <option key={i} value={i}>
              {i}
            </option>
          ))}
        </select>
      </label>
      <label className="block text-sm font-medium text-gray-700 sm:col-span-2">
        Project or use case
        <textarea rows={3} value={form.project} onChange={set("project")} className={`${field} mt-1.5 resize-y`} />
      </label>

      {/* Honeypot: hidden from people, visible to bots */}
      <div className="absolute -left-[9999px]" aria-hidden="true">
        <label>
          Website
          <input tabIndex={-1} autoComplete="off" value={website} onChange={(e) => setWebsite(e.target.value)} />
        </label>
      </div>

      {error && (
        <p role="alert" className="text-sm text-red-700 sm:col-span-2">
          {error}
        </p>
      )}
      <button
        type="submit"
        disabled={state === "sending"}
        className="inline-flex items-center justify-center rounded-full px-8 py-4 text-sm font-bold text-white shadow-md transition-all hover:scale-[1.02] disabled:opacity-60 sm:col-span-2"
        style={{ background: "linear-gradient(135deg, #5C0F26 0%, #E8435A 100%)" }}
      >
        {state === "sending" ? "Sending..." : AIS_CTA.primary.label}
      </button>
    </form>
  );
}
