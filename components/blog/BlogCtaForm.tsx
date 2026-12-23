"use client";

import { useState, type FormEvent } from "react";
import { trackEvent } from "@/lib/analytics";

const FIELDS = [
  { name: "name", label: "Name", type: "text", autoComplete: "name", required: true },
  { name: "email", label: "Work email", type: "email", autoComplete: "email", required: true },
  { name: "company", label: "Company", type: "text", autoComplete: "organization", required: true },
  { name: "phone", label: "Phone (optional)", type: "tel", autoComplete: "tel", required: false },
] as const;

const EMPTY = { name: "", email: "", company: "", phone: "", website: "" };

/** Lead form shown beside blog posts; submits to the shared contact API. */
export function BlogCtaForm({ slug }: { slug: string }) {
  const [form, setForm] = useState(EMPTY);
  const [formRenderedAt] = useState(() => Date.now());
  const [status, setStatus] = useState<"idle" | "sending" | "done">("idle");
  const [error, setError] = useState("");

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    setError("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          service: "Blog enquiry",
          requirements: `Enquiry from blog post: ${slug}`,
          source: "Blog Sidebar Form",
          formRenderedAt,
        }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || "Something went wrong. Please try again.");
      }
      trackEvent("contact_form_submit", { form_location: "blog_sidebar" });
      setStatus("done");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
      setStatus("idle");
    }
  };

  return (
    <div className="rounded-2xl border border-black/10 bg-[#f8f9fa] p-5">
      <p className="text-lg font-semibold leading-snug text-[#121317]">Talk to our AI team</p>
      <p className="mt-1.5 text-sm leading-relaxed text-[#5f6368]">Tell us what you want to automate. We will get back to you.</p>
      {status === "done" ? (
        <p role="status" className="mt-4 text-sm font-medium text-[#121317]">Thank you. Our team will contact you soon.</p>
      ) : (
        <form onSubmit={onSubmit} className="mt-4 space-y-3">
          {FIELDS.map((f) => (
            <label key={f.name} className="block text-xs font-medium text-[#3c4043]">
              {f.label}
              <input
                name={f.name}
                type={f.type}
                autoComplete={f.autoComplete}
                required={f.required}
                value={form[f.name]}
                onChange={(e) => setForm((prev) => ({ ...prev, [f.name]: e.target.value }))}
                className="mt-1 w-full rounded-lg border border-black/15 bg-white px-3 py-2 text-sm text-[#121317] outline-none focus:border-[#5C0F26]"
              />
            </label>
          ))}
          {/* Honeypot: hidden from people, filled by bots. */}
          <input
            type="text"
            name="website"
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
            value={form.website}
            onChange={(e) => setForm((prev) => ({ ...prev, website: e.target.value }))}
            className="absolute -left-[9999px] h-0 w-0"
          />
          {error && <p role="alert" className="text-xs text-red-700">{error}</p>}
          <button
            type="submit"
            disabled={status === "sending"}
            className="w-full rounded-full bg-[#5C0F26] px-5 py-3 text-sm font-semibold text-white transition-opacity hover:opacity-90 disabled:opacity-60"
          >
            {status === "sending" ? "Sending..." : "Get in touch"}
          </button>
        </form>
      )}
    </div>
  );
}
