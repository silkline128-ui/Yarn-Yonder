import { Plus } from 'lucide-react';
import { Currency, Product } from '../types';
import { getPrimaryAndSecondaryPrice } from '../utils/currency';
import { ProductVisual } from './ProductVisual';

interface ProductCardProps {
  product: Product;
  currency: Currency;
  onSelect: (product: Product) => void;
  onQuickAdd: (product: Product) => void;
}

export function ProductCard({ product, currency, onSelect, onQuickAdd }: ProductCardProps) {
  const { primary, secondary } = getPrimaryAndSecondaryPrice(
    product.priceUsd,
    product.pricePkr,
    currency,
  );

  return (
    <article className="group flex flex-col h-full bg-[#FFFFFF] border border-[#E2E6E3] rounded-lg overflow-hidden transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_10px_30px_-18px_rgba(31,36,33,0.22)]">
      <button
        type="button"
        onClick={() => onSelect(product)}
        className="text-left focus-visible:outline-offset-[-2px]"
        aria-label={`View details for ${product.title}`}
      >
        <ProductVisual product={product} />
      </button>

      <div className="flex flex-col flex-1 p-5 gap-3">
        <div className="flex items-center gap-2 text-xs text-[#5B645F]">
          <span>{product.category}</span>
          <span aria-hidden="true">·</span>
          <span>{product.availability}</span>
        </div>

        <button
          type="button"
          onClick={() => onSelect(product)}
          className="text-left"
        >
          <h3 className="font-display text-lg font-medium leading-snug text-[#1F2421] group-hover:text-[#355C68] transition-colors">
            {product.title}
          </h3>
        </button>

        <p className="text-sm text-[#5B645F] leading-relaxed line-clamp-2">
          {product.shortDescription}
        </p>

        <div className="mt-auto pt-4 border-t border-[#E2E6E3] flex items-center justify-between gap-3">
          <div className="min-w-0">
            <p className="text-[15px] font-semibold text-[#1F2421] tabular-nums">{primary}</p>
            <p className="text-xs text-[#5B645F] tabular-nums">approx. {secondary}</p>
          </div>

          <button
            type="button"
            onClick={() => onQuickAdd(product)}
            className="inline-flex items-center gap-1.5 min-h-[40px] px-3.5 py-2 text-xs font-semibold text-[#1F2421] bg-[#EFF2F0] hover:bg-[#355C68] hover:text-white rounded-md transition-colors whitespace-nowrap shrink-0"
            aria-label={`Add ${product.title} to shopping bag`}
          >
            <Plus className="w-3.5 h-3.5" strokeWidth={2} aria-hidden="true" />
            <span>Add</span>
          </button>
        </div>
      </div>
    </article>
  );
}
