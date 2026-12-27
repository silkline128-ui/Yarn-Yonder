import { useState } from 'react';
import { Product } from '../types';

interface ProductVisualProps {
  product: Product;
  className?: string;
}

function StitchMotif({ motif }: { motif: 'grid' | 'arch' | 'waves' | 'diamond' }) {
  if (motif === 'diamond') {
    return (
      <svg
        viewBox="0 0 240 120"
        className="w-full h-full text-[#355C68]/22"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M20 60 L60 20 L100 60 L60 100 Z M80 60 L120 20 L160 60 L120 100 Z M140 60 L180 20 L220 60 L180 100 Z"
          stroke="currentColor"
          strokeWidth="1.5"
        />
        <path
          d="M40 60 L60 40 L80 60 L60 80 Z M100 60 L120 40 L140 60 L120 80 Z M160 60 L180 40 L200 60 L180 80 Z"
          stroke="currentColor"
          strokeWidth="1.25"
        />
        <line x1="16" y1="60" x2="224" y2="60" stroke="currentColor" strokeWidth="0.8" strokeDasharray="4 4" />
      </svg>
    );
  }

  if (motif === 'grid') {
    return (
      <svg
        viewBox="0 0 240 120"
        className="w-full h-full text-[#6E8273]/28"
        fill="none"
        aria-hidden="true"
      >
        {[24, 88, 152].map((x) => (
          <g key={x}>
            <rect x={x} y="16" width="64" height="64" stroke="currentColor" strokeWidth="1.4" />
            <rect x={x + 12} y="28" width="40" height="40" stroke="currentColor" strokeWidth="1.2" />
            <circle cx={x + 32} cy="48" r="9" stroke="currentColor" strokeWidth="1.2" />
            <line x1={x} y1="48" x2={x + 12} y2="48" stroke="currentColor" strokeWidth="1" />
            <line x1={x + 52} y1="48" x2={x + 64} y2="48" stroke="currentColor" strokeWidth="1" />
          </g>
        ))}
        <line x1="24" y1="98" x2="216" y2="98" stroke="currentColor" strokeWidth="0.8" strokeDasharray="3 4" />
      </svg>
    );
  }

  if (motif === 'waves') {
    return (
      <svg
        viewBox="0 0 240 120"
        className="w-full h-full text-[#355C68]/25"
        fill="none"
        aria-hidden="true"
      >
        {[24, 48, 72, 96].map((y) => (
          <path
            key={y}
            d={`M16 ${y} Q 40 ${y - 16}, 64 ${y} T 112 ${y} T 160 ${y} T 208 ${y} T 224 ${y - 6}`}
            stroke="currentColor"
            strokeWidth="1.35"
          />
        ))}
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 240 120"
      className="w-full h-full text-[#9A6B4F]/28"
      fill="none"
      aria-hidden="true"
    >
      {[40, 88, 136, 184].map((x) => (
        <g key={x}>
          <path d={`M${x} 96 V52 A16 16 0 0 1 ${x + 32} 52 V96`} stroke="currentColor" strokeWidth="1.4" />
          <path d={`M${x + 8} 96 V56 A8 8 0 0 1 ${x + 24} 56 V96`} stroke="currentColor" strokeWidth="1.1" />
        </g>
      ))}
      <line x1="24" y1="96" x2="216" y2="96" stroke="currentColor" strokeWidth="1.2" />
    </svg>
  );
}

export function ProductVisual({ product, className = '' }: ProductVisualProps) {
  const [imgFailed, setImgFailed] = useState(false);

  if (product.image && !imgFailed) {
    const isContain = product.imageFit === 'contain';
    return (
      <div className={`relative aspect-[4/3] w-full overflow-hidden bg-[#EFF2F0] ${className}`}>
        <img
          src={product.image}
          alt={product.imageAlt || product.title}
          referrerPolicy="no-referrer"
          loading="lazy"
          onError={() => setImgFailed(true)}
          style={product.imagePosition ? { objectPosition: product.imagePosition } : undefined}
          className={`w-full h-full ${isContain ? 'object-contain py-1.5' : 'object-cover object-center'} transition-transform duration-300 ease-out group-hover:scale-[1.03]`}
        />
      </div>
    );
  }

  const spec = product.specVisual;
  const swatches = spec?.swatches || product.colorways;

  return (
    <div
      className={`relative aspect-[4/3] w-full overflow-hidden bg-[#EFF2F0] p-5 flex flex-col justify-between ${className}`}
    >
      <div className="flex items-center justify-between text-[11px] font-medium tracking-wide text-[#5B645F]">
        <span>{spec?.label || product.category}</span>
        <span className="tabular-nums">{spec?.hookSize || product.sku}</span>
      </div>

      <div className="my-2 flex-1 min-h-0 flex items-center justify-center">
        <StitchMotif motif={spec?.patternMotif || 'grid'} />
      </div>

      <div className="space-y-2.5">
        <div className="grid grid-cols-3 gap-2">
          {swatches.slice(0, 3).map((swatch) => (
            <div key={swatch.name} className="space-y-1">
              <div
                className="h-3.5 w-full rounded-sm border border-[#1F2421]/10"
                style={{ backgroundColor: swatch.hex }}
              />
              <p className="text-[11px] text-[#5B645F] truncate">{swatch.name}</p>
            </div>
          ))}
        </div>
        <div className="pt-2 border-t border-[#E2E6E3] flex items-center justify-between text-[11px] text-[#5B645F] tabular-nums">
          <span>{spec?.skillLevel || product.season}</span>
          <span>{spec?.yardage || product.weight}</span>
        </div>
      </div>
    </div>
  );
}
