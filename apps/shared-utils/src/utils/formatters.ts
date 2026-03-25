/**
 * Formatting utilities — currency, dates, numbers, file sizes, etc.
 */

// ── Currency ────────────────────────────────────────────────────────────
export function formatCurrency(
  value: number,
  currency = 'USD',
  locale = 'en-US'
): string {
  return new Intl.NumberFormat(locale, { style: 'currency', currency }).format(value);
}

// ── Numbers ─────────────────────────────────────────────────────────────
export function formatNumber(value: number, locale = 'en-US', maximumFractionDigits = 2): string {
  return new Intl.NumberFormat(locale, { maximumFractionDigits }).format(value);
}

export function formatPercent(value: number, decimals = 1): string {
  return `${(value * 100).toFixed(decimals)}%`;
}

// ── Dates ────────────────────────────────────────────────────────────────
export function formatDate(
  date: Date | string | number,
  options: Intl.DateTimeFormatOptions = { year: 'numeric', month: 'short', day: 'numeric' },
  locale = 'en-US'
): string {
  return new Intl.DateTimeFormat(locale, options).format(new Date(date));
}

export function formatRelativeTime(date: Date | string | number): string {
  const diff = Date.now() - new Date(date).getTime();
  const seconds = Math.floor(diff / 1000);
  if (seconds < 60)   return `${seconds}s ago`;
  const minutes = Math.floor(seconds / 60);
  if (minutes < 60)   return `${minutes}m ago`;
  const hours   = Math.floor(minutes / 60);
  if (hours < 24)     return `${hours}h ago`;
  const days    = Math.floor(hours / 24);
  if (days < 30)      return `${days}d ago`;
  const months  = Math.floor(days / 30);
  if (months < 12)    return `${months}mo ago`;
  return `${Math.floor(months / 12)}y ago`;
}

// ── Strings ──────────────────────────────────────────────────────────────
export function capitalize(s: string): string {
  return s.charAt(0).toUpperCase() + s.slice(1).toLowerCase();
}

export function truncate(s: string, maxLength: number, ellipsis = '…'): string {
  return s.length > maxLength ? s.slice(0, maxLength) + ellipsis : s;
}

export function slugify(s: string): string {
  return s.toLowerCase().replace(/\s+/g, '-').replace(/[^\w-]/g, '');
}

// ── File size ─────────────────────────────────────────────────────────────
export function formatFileSize(bytes: number): string {
  if (bytes === 0) return '0 B';
  const k = 1024;
  const sizes = ['B', 'KB', 'MB', 'GB', 'TB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return `${parseFloat((bytes / k ** i).toFixed(2))} ${sizes[i]}`;
}
