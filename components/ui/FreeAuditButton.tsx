"use client";

import { useEffect, useState, type CSSProperties, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { BookLiveDemoModal } from "@/components/ai-agents/BookLiveDemoModal";
import { trackEvent } from "@/lib/analytics";

/** A button that opens the free AI audit request form in a popup instead of navigating away. */
export function FreeAuditButton({
  children,
  className,
  style,
  source,
  auditName = "AI Audit",
  description = "Tell us a little about your business. We'll review your workflows and show you where AI can save time and cost.",
}: {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
  /** Where the click came from, saved with the submission. */
  source: string;
  /** Name of the free audit, used in the popup and saved with the submission. */
  auditName?: string;
  /** Text under the popup title. */
  description?: string;
}) {
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  return (
    <>
      <button type="button" onClick={() => {
          trackEvent("book_free_ai_audit_click", { button_location: source });
          setOpen(true);
        }} className={className} style={style}>
        {children}
      </button>
      {mounted &&
        // Portal to <body>: ancestors with transform/will-change would otherwise trap position: fixed.
        createPortal(
          <BookLiveDemoModal
            isOpen={open}
            onClose={() => setOpen(false)}
            title={`Book a Free ${auditName}`}
            description={description}
            submitLabel={`Book My Free ${auditName}`}
            submittingLabel="Sending Your Request..."
            successTitle="Audit Request Received!"
            successMessage="Our team will reach out shortly to schedule your free audit consultation."
            service={auditName}
            requirements={`Free ${auditName} request`}
            source={source}
          />,
          document.body
        )}
    </>
  );
}
