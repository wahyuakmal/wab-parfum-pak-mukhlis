export function formatIDR(amount: number): string {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(amount);
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/['’]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export function isValidExternalUrl(url?: string | null): url is string {
  if (!url) return false;
  try {
    const parsed = new URL(url.trim());
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

export function isValidShopeeProductUrl(url?: string | null): url is string {
  if (!isValidExternalUrl(url)) return false;
  try {
    const parsed = new URL(url.trim());
    const host = parsed.hostname.toLowerCase();
    // Ensure it is an authentic Shopee domain and points to a specific path (not bare homepage)
    const isShopeeHost = host === 'shopee.co.id' || host.endsWith('.shopee.co.id') || host.includes('shopee.');
    const hasProductPath = parsed.pathname.length > 1;
    return isShopeeHost && hasProductPath;
  } catch {
    return false;
  }
}
