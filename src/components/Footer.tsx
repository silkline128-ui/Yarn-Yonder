import { ArrowUpRight } from 'lucide-react';
import { WHATSAPP_BASE_URL } from '../utils/whatsapp';

export function Footer() {
  return (
    <footer className="bg-[#FFFFFF] border-t border-[#E2E6E3]">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 py-12 flex flex-col md:flex-row md:items-center justify-between gap-8">
        <div className="space-y-2">
          <p className="font-display text-xl font-medium text-[#1F2421]">Yarn &amp; Yonder</p>
          <p className="text-sm text-[#5B645F]">
            Handmade crochet bouquets, bags, keychains, home decor, and cozy winter apparel.
          </p>
          <p className="text-xs text-[#5B645F]">
            Ships across Pakistan (PKR) and worldwide (USD) · Secure order confirmation via WhatsApp.
          </p>
        </div>

        <div className="flex flex-col sm:items-end gap-3 text-sm">
          <div className="flex flex-wrap items-center gap-6 text-[#5B645F]">
            <a href="#shop" className="hover:text-[#1F2421] transition-colors whitespace-nowrap">
              Shop
            </a>
            <a href="#palettes" className="hover:text-[#1F2421] transition-colors whitespace-nowrap">
              Palettes
            </a>
            <a href="#gallery" className="hover:text-[#1F2421] transition-colors whitespace-nowrap">
              Gallery
            </a>
            <a href="#reviews" className="hover:text-[#1F2421] transition-colors whitespace-nowrap">
              Reviews
            </a>
          </div>

          <a
            href={WHATSAPP_BASE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#355C68] hover:text-[#284751] hover:underline underline-offset-4 whitespace-nowrap"
          >
            <span>WhatsApp Studio (+44 7861 856344)</span>
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>

      <div className="border-t border-[#E2E6E3] py-5 px-5 sm:px-8">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs text-[#5B645F]">
          <p>© {new Date().getFullYear()} Yarn &amp; Yonder. All rights reserved.</p>
          <p>Baseline conversion shown at 1 USD ≈ 278 PKR.</p>
        </div>
      </div>
    </footer>
  );
}
