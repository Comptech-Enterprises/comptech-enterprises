"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ChevronDown, ArrowRight } from "lucide-react";
import { FreeAuditButton } from "@/components/ui/FreeAuditButton";

// The 12s intro video plays at this speed, so the buttons appear sooner (~7s at 1.75x).
const HERO_VIDEO_SPEED = 1.75;

export function Hero() {
  const [isMobile, setIsMobile] = useState(false);
  const [videoReady, setVideoReady] = useState(false);
  const [buttonsVisible, setButtonsVisible] = useState(false);

  // Determine device size once before mounting the <video> at all — mounting
  // it immediately (desktop-first, since SSR can't know the real viewport)
  // and then flipping `key` on a later resize check forces a second full
  // video download instead of cancelling the first. One decision, one fetch.
  useEffect(() => {
    setIsMobile(window.innerWidth < 768);
    setVideoReady(true);
    const onResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  return (
    <section
      className="relative overflow-hidden"
      style={{ minHeight: "100vh", paddingTop: "var(--nav-height)" }}
      aria-label="Hero"
    >
      {/* Background animation video — plays once, stops on last frame.
          Not mounted until the mobile/desktop check resolves, so only one
          video file is ever requested (see the effect above). */}
      {videoReady ? (
        <video
          key={isMobile ? "mobile-hero" : "desktop-hero"}
          onLoadedMetadata={(e) => {
            e.currentTarget.playbackRate = HERO_VIDEO_SPEED;
          }}
          onPlay={(e) => {
            e.currentTarget.playbackRate = HERO_VIDEO_SPEED;
          }}
          onEnded={() => setButtonsVisible(true)}
          aria-hidden="true"
          tabIndex={-1}
          autoPlay
          muted
          playsInline
          preload="auto"
          // @ts-expect-error - fetchPriority is valid on <video> but missing from React's video element types
          fetchPriority="high"
          poster={isMobile ? "/hero-poster-mobile.webp" : "/hero-poster.webp"}
          className="absolute inset-0 w-full h-full object-cover object-center pointer-events-none"
        >
          <source src={isMobile ? "/hero-bg-mobile.mp4" : "/hero-bg.mp4"} type="video/mp4" />
        </video>
      ) : (
        <div
          className="absolute inset-0 w-full h-full bg-cover bg-center"
          style={{ backgroundImage: "url(/hero-poster.webp)" }}
        />
      )}

      <h1 className="sr-only">Comptech Enterprises: Enterprise IT and AI Solutions in India</h1>

      {/* Gradient mesh blobs for glass depth */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 -left-20 w-[500px] h-[500px] rounded-full blur-3xl opacity-20" style={{ background: "#5C0F26" }} />
        <div className="absolute bottom-1/4 right-0 w-[400px] h-[400px] rounded-full blur-3xl opacity-15" style={{ background: "#1D4ED8" }} />
      </div>

      {/* Bottom fade — blends into pastel mesh */}
      <div
        className="absolute bottom-0 left-0 right-0 h-40 pointer-events-none"
        style={{ background: "linear-gradient(to bottom, transparent 0%, rgba(237,232,242,0.85) 70%, #ede8f2 100%)" }}
      />

      {/* Buttons — fade in after video ends */}
      <div
        className="absolute inset-0 z-10 flex items-end justify-center pb-24"
        style={{
          opacity: buttonsVisible ? 1 : 0,
          transform: buttonsVisible ? "translateY(0)" : "translateY(12px)",
          transition: "opacity 0.5s ease, transform 0.5s ease",
          pointerEvents: buttonsVisible ? "auto" : "none",
        }}
      >
        <div className="flex flex-wrap gap-4 justify-center px-6">
          <FreeAuditButton
            source="Homepage Hero - Free AI Audit Popup"
            className="inline-flex items-center gap-2 rounded-xl px-7 py-3.5 font-semibold text-sm text-white transition-all duration-200 hover:-translate-y-px hover:brightness-110 cursor-pointer"
            style={{
              background: "rgba(92,15,38,0.75)",
              backdropFilter: "blur(16px)",
              WebkitBackdropFilter: "blur(16px)",
              border: "1px solid rgba(255,255,255,0.15)",
              boxShadow: "0 4px 24px rgba(92,15,38,0.35)",
            }}
          >
            Book a Free AI Audit <ArrowRight size={15} />
          </FreeAuditButton>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-xl px-7 py-3.5 font-semibold text-sm text-white transition-all duration-200 hover:-translate-y-px hover:bg-white/20"
            style={{
              background: "rgba(0,0,0,0.55)",
              backdropFilter: "blur(16px)",
              WebkitBackdropFilter: "blur(16px)",
              border: "1px solid rgba(255,255,255,0.2)",
            }}
          >
            Speak to an AI Expert
          </Link>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-7 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-0">
        {[0, 1, 2].map((i) => (
          <motion.div
            key={i}
            animate={{ opacity: [0, 1, 0] }}
            transition={{
              duration: 1,
              repeat: Infinity,
              delay: i * 0.18,
              ease: "easeInOut",
            }}
          >
            <ChevronDown size={20} strokeWidth={2.5} style={{ color: "#5C0F26" }} className="-mt-1.5" />
          </motion.div>
        ))}
      </div>
    </section>
  );
}
