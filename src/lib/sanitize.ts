/**
 * Sanitization utilities to prevent XSS, open redirects, and data exfiltration.
 *
 * All values originating from CMS content should be sanitized before use.
 */

const ALLOWED_PROTOCOLS = ['http:', 'https:', 'mailto:', 'tel:'] as const;

const BARE_EMAIL_PATTERN = /^[^\s@/?#:]+@[^\s@/?#:]+\.[a-zA-Z]{2,}$/;
const PHONE_PATTERN = /^\+?[\d\s().-]{6,}$/;
const BARE_HOST_PATTERN = /^(www\.[^\s/]+|[a-z0-9-]+(\.[a-z0-9-]+)*\.(ar|com|org|net|edu|info))([/?#]\S*)?$/i;

/** Adds the missing scheme to values editors commonly type by hand. */
const normalizeUrl = (value: string): string => {
  if (BARE_EMAIL_PATTERN.test(value)) return `mailto:${value}`;
  if (PHONE_PATTERN.test(value)) return `tel:${value.replace(/[\s().-]/g, '')}`;
  if (value.startsWith('//')) return `https:${value}`;
  if (BARE_HOST_PATTERN.test(value)) return `https://${value}`;
  if (value.startsWith('pages/')) return `/${value}`;
  return value;
};

/**
 * Validates and sanitizes a URL, blocking dangerous protocols like javascript:, data:, etc.
 * Returns '' when there is no safe destination, so callers can render plain text instead of a dead link.
 */
export const sanitizeUrl = (url: string | undefined | null): string => {
  const value = url?.trim();
  if (!value || value === '#') return '';

  const normalized = normalizeUrl(value);
  if (/^[/#?]/.test(normalized)) return normalized;

  try {
    const parsed = new URL(normalized);
    // Block javascript:, data:, vbscript:, etc.
    return ALLOWED_PROTOCOLS.includes(parsed.protocol as (typeof ALLOWED_PROTOCOLS)[number]) ? normalized : '';
  } catch {
    return '';
  }
};

/**
 * Converts any common YouTube URL (watch, youtu.be, shorts, embed) into a privacy-enhanced embed URL.
 * Returns an empty string if the URL is not a YouTube video.
 */
export const sanitizeYouTubeUrl = (url: string | undefined | null): string => {
  if (!url) return '';

  try {
    const parsed = new URL(url.trim());
    const host = parsed.hostname.replace(/^(www|m)\./, '');
    let id: string | null = null;

    if (host === 'youtu.be') {
      id = parsed.pathname.slice(1);
    } else if (host === 'youtube.com' || host === 'youtube-nocookie.com') {
      const match = parsed.pathname.match(/^\/(?:embed|shorts|live)\/([^/]+)/);
      id = match ? match[1] : parsed.searchParams.get('v');
    }

    if (!id || !/^[A-Za-z0-9_-]{11}$/.test(id)) return '';

    const start = parsed.searchParams.get('start');
    const query = start && /^\d+$/.test(start) ? `?start=${start}` : '';
    return `https://www.youtube-nocookie.com/embed/${id}${query}`;
  } catch {
    return '';
  }
};

/**
 * Validates an email address to prevent mailto: protocol injection.
 * Returns the email if valid, or empty string if invalid.
 */
// Accented and other non-ASCII letters are accepted: existing addresses use them (e.g. "comisión.…@…").
// Characters that could add mailto headers (? & = % :) stay excluded.
const EMAIL_PATTERN =
  /^[\p{L}\p{M}\p{N}.!#$'*+/^_`{|}~-]+@[\p{L}\p{N}](?:[\p{L}\p{M}\p{N}-]{0,61}[\p{L}\p{M}\p{N}])?(?:\.[\p{L}\p{N}](?:[\p{L}\p{M}\p{N}-]{0,61}[\p{L}\p{M}\p{N}])?)*\.\p{L}{2,}$/u;

export const sanitizeEmail = (email: string | undefined | null): string => {
  if (!email || typeof email !== 'string') return '';
  const trimmed = email.trim();
  return EMAIL_PATTERN.test(trimmed) ? trimmed : '';
};

/**
 * Derives a mailto: or tel: link from a label that is itself an email or phone number,
 * for contact entries saved without a URL. Returns '' otherwise.
 */
export const contactUrlFromText = (text: string | undefined | null): string => {
  if (!text) return '';
  const email = sanitizeEmail(text.replace(/\s*@\s*/, '@'));
  if (email) return `mailto:${email}`;
  const phone = text
    .trim()
    .match(/^(?:(?:fijo|tel[eé]fono|tel\.?|whatsapp)\s*:?\s*)?(\+?[\d\s()-]{8,}?)(?:\s*int(?:ernos?|\.)[\s\d,y-]*)?$/i);
  return phone ? `tel:${phone[1].replace(/[\s()-]/g, '')}` : '';
};

/**
 * Validates a CSS hex color value to prevent style injection.
 * Returns the value if it matches #RGB or #RRGGBB, otherwise undefined.
 */
const HEX_COLOR_PATTERN = /^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$/;

export const sanitizeHexColor = (hex: string | undefined | null): string | undefined => {
  if (!hex || typeof hex !== 'string') return undefined;
  return HEX_COLOR_PATTERN.test(hex) ? hex : undefined;
};

/**
 * Validates an HTML input type attribute against an allowlist.
 * Returns 'text' for unknown or unsafe types.
 */
const ALLOWED_INPUT_TYPES = [
  'text',
  'email',
  'tel',
  'url',
  'number',
  'date',
  'time',
  'datetime-local',
  'month',
  'week',
  'color',
  'range',
  'search',
  'checkbox',
  'radio',
  'textarea',
] as const;

export const sanitizeInputType = (type: string | undefined | null): string => {
  if (!type || typeof type !== 'string') return 'text';
  const lower = type.toLowerCase();
  return (ALLOWED_INPUT_TYPES as readonly string[]).includes(lower) ? lower : 'text';
};

/**
 * Validates form HTTP methods to prevent arbitrary method injection.
 */
const ALLOWED_FORM_METHODS = ['get', 'post'] as const;

export const sanitizeFormMethod = (method: string | undefined | null): string => {
  if (method === undefined || method === null || method === '') {
    return 'post';
  }
  const lower = method.toLowerCase();
  return ALLOWED_FORM_METHODS.includes(lower as (typeof ALLOWED_FORM_METHODS)[number]) ? lower : 'post';
};

/**
 * Validates a form action URL. Only same-origin paths and HTTPS URLs on hosts listed in
 * NEXT_PUBLIC_FORM_ACTION_HOSTS (comma separated, also used by the CSP) are allowed.
 * Returns an empty string for anything else.
 */
const FORM_ACTION_HOSTS = (process.env.NEXT_PUBLIC_FORM_ACTION_HOSTS ?? '')
  .split(',')
  .map((host) => host.trim())
  .filter(Boolean);

export const sanitizeFormAction = (url: string | undefined | null): string => {
  if (!url) return '';
  if (/^\/(?![/\\])/.test(url)) return url;

  try {
    const parsed = new URL(url);
    return parsed.protocol === 'https:' && FORM_ACTION_HOSTS.includes(parsed.host) ? url : '';
  } catch {
    return '';
  }
};
