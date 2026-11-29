import { useEffect, useState } from 'react';
import { readPalette, savePalette, syncPaletteAcrossTabs, type PaletteId } from '../theme/palette';

/**
 * Temporary owner tool: switch the whole site between palette options live.
 * Remove once a palette is chosen (and move its values into :root in tokens.css).
 * Choice persists in localStorage and can be preset with ?palette=sand in the URL.
 */
const PALETTES = [
  { id: 'porcelain', name: 'Porcelain', swatch: ['#eef1f5', '#0f172a', '#2b59ff'] },
  { id: 'sand', name: 'Sand', swatch: ['#efe7dc', '#2a211b', '#b4502a'] },
  { id: 'sage', name: 'Sage', swatch: ['#e2e8e0', '#1c2a22', '#2f6b4f'] },
  { id: 'lavender', name: 'Lavender', swatch: ['#ebe8f4', '#1d1a33', '#5146e0'] },
  { id: 'sky', name: 'Sky', swatch: ['#e3edf5', '#0b2239', '#0b5fd6'] },
  { id: 'blush', name: 'Blush', swatch: ['#f3e7e4', '#2b1a1f', '#9a3a5c'] },
  { id: 'night', name: 'Night', swatch: ['#0a0a0b', '#f4f4f5', '#2f5fff'] },
] as const;


export function PalettePicker() {
  const [palette, setPalette] = useState<PaletteId>(readPalette);
  const [open, setOpen] = useState(true);

  useEffect(() => {
    savePalette(palette);
  }, [palette]);

  useEffect(() => syncPaletteAcrossTabs(setPalette), []);

  return (
    <div className="fixed bottom-4 right-4 z-[150] font-sans">
      {open ? (
        <div className="rounded-2xl border border-black/10 bg-white/90 p-3 shadow-lg backdrop-blur" style={{ color: '#111' }}>
          <div className="mb-2 flex items-center justify-between gap-6">
            <p className="caption-3">Colour options</p>
            <button type="button" onClick={() => setOpen(false)} className="caption-4 cursor-pointer opacity-60 hover:opacity-100">
              Hide
            </button>
          </div>
          <div className="flex flex-col gap-1" role="radiogroup" aria-label="Site colour palette">
            {PALETTES.map((p) => (
              <button
                key={p.id}
                type="button"
                role="radio"
                aria-checked={palette === p.id}
                onClick={() => setPalette(p.id)}
                className={`flex cursor-pointer items-center gap-3 rounded-lg px-2 py-1.5 text-left transition-colors ${
                  palette === p.id ? 'bg-black/10' : 'hover:bg-black/5'
                }`}
              >
                <span className="flex">
                  {p.swatch.map((c, i) => (
                    <span key={i} className="-ml-1 h-5 w-5 rounded-full border border-black/15 first:ml-0" style={{ background: c }} />
                  ))}
                </span>
                <span className="body-5">{p.name}</span>
              </button>
            ))}
          </div>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="caption-3 cursor-pointer rounded-full border border-black/10 bg-white/90 px-3 py-2 shadow-lg"
          style={{ color: '#111' }}
        >
          Colours
        </button>
      )}
    </div>
  );
}
