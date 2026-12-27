import { ArrowUpRight, Check, ShoppingBag, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Colorway, Currency, Product } from '../types';
import { getPrimaryAndSecondaryPrice } from '../utils/currency';
import { buildQuickProductMessage, buildWhatsAppUrl } from '../utils/whatsapp';
import { ProductVisual } from './ProductVisual';

interface ProductDetailModalProps {
  product: Product | null;
  currency: Currency;
  onClose: () => void;
  onAddToBag: (product: Product, colorway: Colorway, option: string) => void;
}

export function ProductDetailModal({
  product,
  currency,
  onClose,
  onAddToBag,
}: ProductDetailModalProps) {
  const [selectedColorway, setSelectedColorway] = useState<Colorway | null>(null);
  const [selectedOption, setSelectedOption] = useState<string>('');

  useEffect(() => {
    if (product) {
      setSelectedColorway(product.colorways[0]);
      setSelectedOption(product.options[0]);
    }
  }, [product]);

  useEffect(() => {
    if (!product) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [product, onClose]);

  if (!product || !selectedColorway) return null;

  const { primary, secondary } = getPrimaryAndSecondaryPrice(
    product.priceUsd,
    product.pricePkr,
    currency,
  );

  const quickWhatsAppUrl = buildWhatsAppUrl(
    buildQuickProductMessage({
      title: product.title,
      category: product.category,
      colorwayName: selectedColorway.name,
      option: selectedOption,
      priceUsd: product.priceUsd,
      pricePkr: product.pricePkr,
      currency,
    }),
  );

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#1F2421]/45 backdrop-blur-[2px] animate-fade-in"
      role="dialog"
      aria-modal="true"
      aria-label={product.title}
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-[#FFFFFF] border border-[#E2E6E3] rounded-lg shadow-2xl grid grid-cols-1 lg:grid-cols-2 animate-modal-rise"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close product details"
          className="absolute top-3 right-3 z-10 w-10 h-10 inline-flex items-center justify-center rounded-md bg-[#FFFFFF]/90 text-[#1F2421] border border-[#E2E6E3] hover:bg-[#EFF2F0] transition-colors"
        >
          <X className="w-4 h-4" aria-hidden="true" />
        </button>

        <div className="bg-[#EFF2F0] flex flex-col justify-center">
          <ProductVisual product={product} className="lg:h-full lg:aspect-auto" />
        </div>

        <div className="p-6 sm:p-8 flex flex-col gap-5">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2 text-xs text-[#5B645F]">
              <span>{product.category}</span>
              <span aria-hidden="true">·</span>
              <span>{product.season}</span>
              <span aria-hidden="true">·</span>
              <span>{product.availability}</span>
            </div>

            <h2 className="font-display text-2xl sm:text-3xl font-medium tracking-tight text-[#1F2421]">
              {product.title}
            </h2>

            <div className="flex items-baseline gap-2.5 pt-1">
              <span className="text-xl font-semibold text-[#1F2421] tabular-nums">{primary}</span>
              <span className="text-sm text-[#5B645F] tabular-nums">approx. {secondary}</span>
            </div>
          </div>

          <p className="text-sm text-[#5B645F] leading-relaxed">{product.story}</p>

          <div className="space-y-2.5">
            <p className="text-xs font-semibold text-[#1F2421]">
              Shade / Edition: <span className="font-normal text-[#5B645F]">{selectedColorway.name}</span>
            </p>
            <div className="flex flex-wrap gap-2">
              {product.colorways.map((colorway) => {
                const isSelected = colorway.name === selectedColorway.name;
                return (
                  <button
                    key={colorway.name}
                    type="button"
                    onClick={() => setSelectedColorway(colorway)}
                    className={`inline-flex items-center gap-2 min-h-[40px] px-3 py-1.5 text-xs font-medium rounded-md border transition-colors ${
                      isSelected
                        ? 'border-[#355C68] bg-[#EFF2F0] text-[#1F2421]'
                        : 'border-[#E2E6E3] bg-[#FFFFFF] text-[#5B645F] hover:border-[#355C68]/50'
                    }`}
                  >
                    <span
                      className="w-3.5 h-3.5 rounded-sm border border-[#1F2421]/15 shrink-0"
                      style={{ backgroundColor: colorway.hex }}
                    />
                    <span className="whitespace-nowrap">{colorway.name}</span>
                    {isSelected && <Check className="w-3 h-3 text-[#355C68]" aria-hidden="true" />}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="space-y-2.5">
            <p className="text-xs font-semibold text-[#1F2421]">{product.optionLabel}</p>
            <div className="flex flex-wrap gap-2">
              {product.options.map((option) => {
                const isSelected = option === selectedOption;
                return (
                  <button
                    key={option}
                    type="button"
                    onClick={() => setSelectedOption(option)}
                    className={`min-h-[40px] px-3.5 py-1.5 text-xs font-medium rounded-md border transition-colors whitespace-nowrap ${
                      isSelected
                        ? 'border-[#355C68] bg-[#355C68] text-white'
                        : 'border-[#E2E6E3] bg-[#FFFFFF] text-[#1F2421] hover:border-[#355C68]/50'
                    }`}
                  >
                    {option}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 pt-1">
            <button
              type="button"
              onClick={() => {
                onAddToBag(product, selectedColorway, selectedOption);
                onClose();
              }}
              className="flex-1 inline-flex items-center justify-center gap-2 min-h-[46px] px-5 py-2.5 text-sm font-semibold text-white bg-[#355C68] hover:bg-[#284751] rounded-md transition-colors whitespace-nowrap"
            >
              <ShoppingBag className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
              <span>Add to Bag</span>
            </button>

            <a
              href={quickWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 min-h-[46px] px-5 py-2.5 text-sm font-semibold text-[#1F2421] bg-[#EFF2F0] hover:bg-[#E2E6E3] rounded-md transition-colors whitespace-nowrap"
            >
              <span>Order Now</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>

          <dl className="pt-4 border-t border-[#E2E6E3] grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3 text-xs">
            <div>
              <dt className="text-[#5B645F]">Fiber &amp; Material</dt>
              <dd className="font-medium text-[#1F2421] mt-0.5">{product.fiber}</dd>
            </div>
            <div>
              <dt className="text-[#5B645F]">Weight &amp; Hook</dt>
              <dd className="font-medium text-[#1F2421] mt-0.5">
                {product.weight} · {product.hookAndGauge}
              </dd>
            </div>
            <div>
              <dt className="text-[#5B645F]">Care / Format</dt>
              <dd className="font-medium text-[#1F2421] mt-0.5">{product.careNote}</dd>
            </div>
            <div>
              <dt className="text-[#5B645F]">Turnaround</dt>
              <dd className="font-medium text-[#1F2421] mt-0.5">{product.turnaround}</dd>
            </div>
          </dl>
        </div>
      </div>
    </div>
  );
}
