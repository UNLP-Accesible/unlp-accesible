const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET;

// Extra hosts CMS forms may post to. Also enforced in src/lib/sanitize.ts.
const formActionSources = (process.env.NEXT_PUBLIC_FORM_ACTION_HOSTS ?? '')
  .split(',')
  .map((host) => host.trim())
  .filter(Boolean)
  .map((host) => `https://${host}`);

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'standalone',
  poweredByHeader: false,
  experimental: {
    taint: true,
    globalNotFound: true,
  },
  logging: {
    fetches: { fullUrl: false },
  },
  images: {
    // Only this project's images may reach the optimizer. Without both variables, none are allowed.
    remotePatterns:
      projectId && dataset
        ? [
            {
              protocol: 'https',
              hostname: 'cdn.sanity.io',
              port: '',
              pathname: `/images/${projectId}/${dataset}/**`,
            },
          ]
        : [],
    formats: ['image/webp'],
    qualities: [75],
  },
  async headers() {
    const baseHeaders = [
      { key: 'X-DNS-Prefetch-Control', value: 'on' },
      { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains; preload' },
      { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
      { key: 'X-Content-Type-Options', value: 'nosniff' },
      { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
      { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
    ];

    return [
      {
        // Lets the service worker keep public pages for offline reading. Draft previews carry the
        // bypass cookie and are never marked.
        source: '/((?!studio(?:/|$)|api(?:/|$)).*)',
        missing: [{ type: 'cookie', key: '__prerender_bypass' }],
        headers: [{ key: 'X-Offline-Cache', value: 'public' }],
      },
      {
        // Main site: strict CSP — no unsafe-eval, no third-party script hosts.
        // script-src keeps 'unsafe-inline' because Next.js emits inline bootstrap scripts and a
        // nonce would force every page to be rendered on each request.
        source: '/((?!studio(?:/|$)).*)',
        headers: [
          ...baseHeaders,
          {
            key: 'Content-Security-Policy',
            value: [
              "default-src 'self'",
              "script-src 'self' 'unsafe-inline'",
              "style-src 'self' 'unsafe-inline'",
              "img-src 'self' https://cdn.sanity.io data: blob:",
              "font-src 'self'",
              'frame-src https://www.youtube-nocookie.com',
              "connect-src 'self' https://*.api.sanity.io https://*.sanity.io",
              "media-src 'self'",
              "object-src 'none'",
              "base-uri 'self'",
              ["form-action 'self'", ...formActionSources].join(' '),
              "frame-ancestors 'self'",
              "worker-src 'self'",
            ].join('; '),
          },
        ],
      },
      {
        // Sanity Studio: relaxed CSP — Studio requires unsafe-eval for its code editor
        source: '/studio/:path*',
        headers: [
          ...baseHeaders,
          {
            key: 'Content-Security-Policy',
            value: [
              "default-src 'self'",
              "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://cdn.sanity.io https://core.sanity-cdn.com",
              "style-src 'self' 'unsafe-inline' https://cdn.sanity.io",
              "img-src 'self' https://cdn.sanity.io data: blob:",
              "font-src 'self' https://cdn.sanity.io",
              "frame-src 'self' https://cdn.sanity.io",
              "connect-src 'self' https://*.api.sanity.io https://*.sanity.io wss://*.sanity.io",
              "media-src 'self' https://cdn.sanity.io",
              "object-src 'none'",
              "base-uri 'self'",
              "form-action 'self'",
              "frame-ancestors 'self'",
            ].join('; '),
          },
        ],
      },
    ];
  },
};

export default nextConfig;
