import type { NextConfig } from "next";

/**
 * Loud, at build time, in the place the owner actually reads: the deploy log.
 *
 * Without these two variables the quotation endpoints still accept a lead and
 * return a reference, but nothing leaves the server — the lead exists only as
 * a line in the function log. The site looks finished while being unable to
 * receive a customer, so say so on every build until it is configured.
 */
if (!process.env.RESEND_API_KEY || !process.env.QUOTE_NOTIFY_EMAIL) {
  console.warn(
    "\n⚠  Leads are NOT being e-mailed.\n" +
      "   RESEND_API_KEY and QUOTE_NOTIFY_EMAIL are not both set, so /api/quote and\n" +
      "   /api/bulk-quote only write to the server log. Set both in Vercel to switch\n" +
      "   e-mail delivery on; no code change is needed.\n",
  );
}

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  compress: true,

  /**
   * Vercel enables Deployment Protection (SSO) on *.vercel.app URLs for this
   * project, which means the platform itself answers with a login page before
   * our app is ever reached. Our own security headers are therefore the only
   * ones a visitor will see on the custom domain — keep them complete here.
   */
  images: {
    formats: ["image/avif", "image/webp"],
    minimumCacheTTL: 60 * 60 * 24 * 30,
  },
  /**
   * The cassette 4.0–6.0 HP capacity page was split into the two bands the
   * owner actually prices — 4.0–4.5 HP and 5.0–6.0 HP — on 15 Dec 2026. Anything
   * holding the old URL lands on the lower of the two, which carries the same
   * servicing figures.
   */
  async redirects() {
    return [
      {
        source: "/ceiling-cassette-aircond-servicing/4-0-6-0-hp",
        destination: "/ceiling-cassette-aircond-servicing/4-0-4-5-hp",
        permanent: true,
      },
      {
        source: "/servis/aircond-cassette/4-0-6-0-hp",
        destination: "/servis/aircond-cassette/4-0-4-5-hp",
        permanent: true,
      },
      // Ducted work is outside what the business takes, so the ducted pages
      // came down. Old links land on the nearest in-scope page rather than a
      // bare 404.
      ...[
        ["/blog/ceiling-cassette-vs-ducted", "/blog/ceiling-cassette-servicing"],
        ["/ms/blog/ceiling-cassette-vs-ducted", "/ms/blog/ceiling-cassette-servicing"],
        ["/zh/blog/ceiling-cassette-vs-ducted", "/zh/blog/ceiling-cassette-servicing"],
        [
          "/services/installation/ducted-concealed",
          "/services/installation",
        ],
        [
          "/servis/pemasangan/ducted-concealed",
          "/servis/pemasangan",
        ],
        [
          "/zh/services/installation/ducted-concealed",
          "/zh/services/installation",
        ],
      ].map(([source, destination]) => ({ source, destination, permanent: true })),
    ];
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          {
            key: "Permissions-Policy",
            value:
              "camera=(), microphone=(), geolocation=(), payment=(), usb=(), browsing-topics=()",
          },
          // Only meaningful over HTTPS; ignored on http://localhost.
          {
            key: "Strict-Transport-Security",
            value: "max-age=63072000; includeSubDomains; preload",
          },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          {
            key: "X-DNS-Prefetch-Control",
            value: "on",
          },
        ],
      },
      {
        // Never let bots or CDNs cache a stale API response.
        source: "/api/(.*)",
        headers: [
          { key: "Cache-Control", value: "no-store, max-age=0" },
          { key: "X-Robots-Tag", value: "noindex" },
        ],
      },
    ];
  },
};

export default nextConfig;
