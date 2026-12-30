import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "logo.clearbit.com",
      },
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
  },
  experimental: {
    optimizePackageImports: ["lucide-react", "framer-motion"],
    // Inline the (small) CSS into the HTML so it no longer blocks first paint.
    inlineCss: true,
  },
  // Static files in /public are not content-hashed, so give them a 30-day cache (not "immutable").
  async headers() {
    // Security headers on every page. The CSP allows only the origins the site really uses: Google Analytics,
    // Microsoft Clarity, the Google Maps embed on /contact and YouTube embeds in blog posts. 'unsafe-inline' stays for scripts and styles
    // because Next.js and the JSON-LD blocks use inline code (a nonce-based policy would make every page dynamic).
    const csp = [
      "default-src 'self'",
      "script-src 'self' 'unsafe-inline' https://www.googletagmanager.com https://www.clarity.ms https://scripts.clarity.ms",
      "style-src 'self' 'unsafe-inline'",
      "img-src 'self' data: blob: https:",
      "font-src 'self' data:",
      "media-src 'self' blob:",
      "connect-src 'self' https://www.google-analytics.com https://*.google-analytics.com https://analytics.google.com https://*.analytics.google.com https://*.g.doubleclick.net https://www.google.com https://www.googletagmanager.com https://*.clarity.ms https://c.bing.com",
      "frame-src https://www.google.com https://www.youtube-nocookie.com",
      "object-src 'none'",
      "base-uri 'self'",
      "form-action 'self'",
      "frame-ancestors 'self'",
    ].join("; ");
    const security = [
      { key: "Strict-Transport-Security", value: "max-age=31536000" },
      { key: "X-Frame-Options", value: "SAMEORIGIN" },
      { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
      { key: "X-Content-Type-Options", value: "nosniff" },
      { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
      ...(process.env.NODE_ENV === "production" ? [{ key: "Content-Security-Policy", value: csp }] : []),
    ];
    const cache = [{ key: "Cache-Control", value: "public, max-age=2592000, stale-while-revalidate=86400" }];
    // Only static files. A bare `/blog/:path*` would also cache the blog post HTML pages for 30 days.
    const dirs = ["clients", "blog", "images", "logos", "logo's", "carousel"].map((d) => `/${d}/:path*.:ext(webp|png|jpe?g|gif|svg|avif|ico|mp4)`);
    const files = [
      "/hero-bg.mp4",
      "/hero-bg-mobile.mp4",
      "/hero-poster.webp",
      "/hero-poster-mobile.webp",
      "/training-bg.mp4",
      "/training-bg-mobile.mp4",
      "/sales-ai-agent.mp4",
      "/short-social-media-ai.mp4",
    ];
    return [
      { source: "/:path*", headers: security },
      ...[...dirs, ...files].map((source) => ({ source, headers: cache })),
    ];
  },
  async redirects() {
    return [
      {
        // Post moved to a URL that matches its new title (Dec 2026).
        source: "/blog/google-search-console-ai-clicks-query-groups-impression-share",
        destination: "/blog/google-december-2026-ai-search-update",
        permanent: true,
      },
      {
        // Post retired; sent to the custom AI agents guide and removed from the sitemap.
        source: "/blog/gemini-3-8-flash-enterprise-ai-integration",
        destination: "/blog/custom-ai-agents-for-business",
        // Explicit 301: `permanent: true` would send 308.
        statusCode: 301,
      },
      {
        // Older GEO guide retired; its topic is covered by the updated "What Is GEO?" post.
        source: "/blog/generative-engine-optimization-geo-guide-2026",
        destination: "/blog/what-is-geo",
        // Explicit 301: `permanent: true` would send 308.
        statusCode: 301,
      },
      {
        source: "/annual-management-contracts",
        destination: "/services#amc",
        permanent: true,
      },
      {
        source: "/services-4",
        destination: "/services",
        permanent: true,
      },
      {
        source: "/network-solutions-1",
        destination: "/services#networking",
        permanent: true,
      },
      {
        source: "/services-1",
        destination: "/services",
        permanent: true,
      },
      {
        source: "/end-user-computer",
        destination: "/services#euc",
        permanent: true,
      },
      {
        source: "/security-solutions-1",
        destination: "/services#security",
        permanent: true,
      },
      {
        source: "/data-centre-solutions-1",
        destination: "/services#datacenter",
        permanent: true,
      },
      {
        source: "/copy-of-ai-vision",
        destination: "/ai-solutions",
        permanent: true,
      },
      {
        source: "/services-9",
        destination: "/services",
        permanent: true,
      },
      {
        source: "/team-3",
        destination: "/",
        permanent: true,
      },
      {
        source: "/partners-and-brands",
        destination: "/partners",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
