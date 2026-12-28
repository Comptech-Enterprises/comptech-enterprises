"use client";

import { useEffect, useState } from "react";
import { MessageCircle } from "lucide-react";
import { FreeAuditButton } from "@/components/ui/FreeAuditButton";
import { COMPANY } from "@/lib/constants";
import { trackEvent } from "@/lib/analytics";

const BUTTON = "flex min-h-[46px] flex-1 items-center justify-center gap-2 rounded-full px-3 text-sm font-semibold";

/**
 * Bar with two buttons pinned to the bottom of the screen while reading, below `xl` only.
 * Wide screens show the lead form beside the article instead. The bar hides once the form
 * (`formId`) comes into view, so the two never compete.
 */
export function BlogMobileCta({ formId }: { formId: string }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const update = () => {
      const form = document.getElementById(formId);
      const beforeForm = !form || form.getBoundingClientRect().top > window.innerHeight;
      setVisible(window.scrollY > 400 && beforeForm);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [formId]);

  return (
    <div
      role="region"
      aria-label="Contact Comptech"
      className={`fixed inset-x-0 bottom-0 z-40 border-t border-black/10 bg-white px-4 pt-3 shadow-[0_-4px_20px_rgba(0,0,0,0.06)] transition-[transform,visibility] duration-300 motion-reduce:transition-none xl:hidden ${
        visible ? "visible translate-y-0" : "invisible translate-y-full"
      }`}
      style={{ paddingBottom: "calc(0.75rem + env(safe-area-inset-bottom))" }}
    >
      <div className="mx-auto flex max-w-[560px] gap-3">
        <FreeAuditButton source="Blog Mobile Bar" className={`${BUTTON} bg-[#5C0F26] text-white`}>
          Free AI Audit
        </FreeAuditButton>
        <a
          href={`https://wa.me/${COMPANY.whatsapp}`}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackEvent("whatsapp_click", { button_location: "Blog Mobile Bar" })}
          className={`${BUTTON} border border-black/15 bg-white text-[#121317]`}
        >
          <MessageCircle size={17} aria-hidden="true" />
          WhatsApp us
        </a>
      </div>
    </div>
  );
}
