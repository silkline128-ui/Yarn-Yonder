import { ArrowUpRight } from 'lucide-react';
import { COLOR_PALETTES } from '../data/catalog';
import { PaletteId } from '../types';
import { buildCustomInquiryMessage, buildWhatsAppUrl } from '../utils/whatsapp';

interface PaletteSectionProps {
  activePaletteId: PaletteId | null;
  onSelectPalette: (paletteId: PaletteId | null) => void;
}

export function PaletteSection({ activePaletteId, onSelectPalette }: PaletteSectionProps) {
  const handlePaletteClick = (paletteId: PaletteId) => {
    const next = activePaletteId === paletteId ? null : paletteId;
    onSelectPalette(next);
    if (next) {
      document.getElementById('shop')?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="palettes" className="py-20 sm:py-24 border-t border-[#E2E6E3] bg-[#FFFFFF]">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="max-w-2xl mb-12 space-y-3">
          <p className="text-xs font-medium tracking-wide text-[#5B645F]">
            2026 Color Direction · Seasonal Curations
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-medium tracking-tight text-[#1F2421] text-balance">
            Trending yarn palettes crafted for calm drape
          </h2>
          <p className="text-[15px] text-[#5B645F] leading-relaxed">
            This year moves away from random scrap mixes toward tonal, daylight-friendly harmonies.
            Select any palette to filter matching pieces, or request a custom dye pairing directly on WhatsApp.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {COLOR_PALETTES.map((palette) => {
            const isActive = activePaletteId === palette.id;
            const waUrl = buildWhatsAppUrl(
              buildCustomInquiryMessage({
                subject: `${palette.title} Palette Custom Order`,
                paletteName: palette.swatches.map((s) => s.name).join(', '),
              }),
            );

            return (
              <div
                key={palette.id}
                className={`flex flex-col h-full p-5 rounded-lg border transition-all duration-200 ${
                  isActive
                    ? 'border-[#355C68] bg-[#EFF2F0]/60'
                    : 'border-[#E2E6E3] bg-[#F7F8F7] hover:border-[#355C68]/45'
                }`}
              >
                <div className="grid grid-cols-4 gap-1.5 mb-5" aria-label={`${palette.title} color swatches`}>
                  {palette.swatches.map((swatch) => (
                    <div key={swatch.hex} className="space-y-1.5">
                      <div
                        className="aspect-[3/4] w-full rounded-sm border border-[#1F2421]/10"
                        style={{ backgroundColor: swatch.hex }}
                        title={`${swatch.name} (${swatch.hex})`}
                      />
                    </div>
                  ))}
                </div>

                <p className="text-xs text-[#5B645F] mb-1.5">{palette.seasonTag}</p>
                <h3 className="font-display text-xl font-medium text-[#1F2421] mb-2">
                  {palette.title}
                </h3>
                <p className="text-sm text-[#5B645F] leading-relaxed mb-4">
                  {palette.description}
                </p>

                <div className="mb-5 text-xs text-[#5B645F] leading-relaxed">
                  <span className="font-semibold text-[#1F2421]">Best for:</span> {palette.pairings}
                </div>

                <div className="mt-auto pt-4 border-t border-[#E2E6E3] flex flex-wrap items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => handlePaletteClick(palette.id)}
                    className={`min-h-[38px] px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap ${
                      isActive
                        ? 'bg-[#355C68] text-white'
                        : 'bg-[#FFFFFF] text-[#1F2421] border border-[#E2E6E3] hover:border-[#355C68]'
                    }`}
                  >
                    {isActive ? 'Showing Items' : 'Shop Palette'}
                  </button>

                  <a
                    href={waUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-medium text-[#355C68] hover:text-[#284751] hover:underline underline-offset-4 whitespace-nowrap"
                  >
                    <span>Custom</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
