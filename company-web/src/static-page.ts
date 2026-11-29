/**
 * Entry for the static pages (privacy.html, terms.html, 404.html).
 * Loads the same fonts + tokens as the app so every palette applies identically,
 * then applies the saved palette and keeps it in sync with other open tabs.
 */
import './styles/fonts.css';
import './styles/tokens.css';
import { applyPalette, readPalette, syncPaletteAcrossTabs } from './theme/palette';

applyPalette(readPalette());
syncPaletteAcrossTabs();
