/**
 * Single source of truth for the active colour palette, shared by the main app and the
 * static pages (privacy, terms, 404). The palettes themselves live in src/styles/tokens.css.
 */
export const PALETTE_KEY = 'vektor-palette';
export const PALETTE_IDS = ['porcelain', 'sand', 'sage', 'lavender', 'sky', 'blush', 'night'] as const;
export type PaletteId = (typeof PALETTE_IDS)[number];
export const DEFAULT_PALETTE: PaletteId = 'porcelain';

export function isPalette(value: unknown): value is PaletteId {
  return typeof value === 'string' && (PALETTE_IDS as readonly string[]).includes(value);
}

export function readPalette(): PaletteId {
  try {
    const fromUrl = new URLSearchParams(window.location.search).get('palette');
    if (isPalette(fromUrl)) return fromUrl;
    const saved = window.localStorage.getItem(PALETTE_KEY);
    if (isPalette(saved)) return saved;
  } catch {
    /* storage blocked: fall through */
  }
  return DEFAULT_PALETTE;
}

/** 'night' is the base :root theme; every other palette is an attribute override. */
export function applyPalette(id: PaletteId): void {
  const root = document.documentElement;
  if (id === 'night') root.removeAttribute('data-palette');
  else root.setAttribute('data-palette', id);
}

export function savePalette(id: PaletteId): void {
  applyPalette(id);
  try {
    window.localStorage.setItem(PALETTE_KEY, id);
  } catch {
    /* ignore */
  }
}

/** Keep every open tab/page in sync when the palette changes elsewhere. */
export function syncPaletteAcrossTabs(onChange?: (id: PaletteId) => void): () => void {
  const handler = (e: StorageEvent) => {
    if (e.key === PALETTE_KEY && isPalette(e.newValue)) {
      applyPalette(e.newValue);
      onChange?.(e.newValue);
    }
  };
  window.addEventListener('storage', handler);
  return () => window.removeEventListener('storage', handler);
}
