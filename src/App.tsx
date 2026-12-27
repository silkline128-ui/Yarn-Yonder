import { ArrowDownRight, ArrowUpRight, Check, X } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { CartDrawer } from './components/CartDrawer';
import { Footer } from './components/Footer';
import { GalleryReviewsSection } from './components/GalleryReviewsSection';
import { Navbar } from './components/Navbar';
import { PaletteSection } from './components/PaletteSection';
import { ProductCard } from './components/ProductCard';
import { ProductDetailModal } from './components/ProductDetailModal';
import { COLOR_PALETTES, HERO_MEDIA, PRODUCTS } from './data/catalog';
import {
  CartItem,
  Colorway,
  Currency,
  PaletteId,
  Product,
  ProductCategory,
  SeasonFilter,
} from './types';

const STORAGE_BAG_KEY = 'yarn_yonder_bag_v2';
const STORAGE_CURRENCY_KEY = 'yarn_yonder_currency_v1';

function loadInitialBag(): CartItem[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_BAG_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function loadInitialCurrency(): Currency {
  try {
    const raw = window.localStorage.getItem(STORAGE_CURRENCY_KEY);
    if (raw === Currency.USD || raw === Currency.PKR) return raw;
  } catch {
    // ignore storage errors
  }
  return Currency.PKR;
}

export default function App() {
  const [bannerVisible, setBannerVisible] = useState(true);
  const [heroImgFailed, setHeroImgFailed] = useState(false);

  const [currency, setCurrency] = useState<Currency>(loadInitialCurrency);
  const [bagItems, setBagItems] = useState<CartItem[]>(loadInitialBag);
  const [isBagOpen, setIsBagOpen] = useState(false);

  const [category, setCategory] = useState<ProductCategory>(ProductCategory.All);
  const [season, setSeason] = useState<SeasonFilter>(SeasonFilter.All);
  const [activePaletteId, setActivePaletteId] = useState<PaletteId | null>(null);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [toastText, setToastText] = useState<string | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_BAG_KEY, JSON.stringify(bagItems));
    } catch {
      // ignore storage errors
    }
  }, [bagItems]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_CURRENCY_KEY, currency);
    } catch {
      // ignore storage errors
    }
  }, [currency]);

  const showToast = (message: string) => {
    setToastText(message);
  };

  useEffect(() => {
    if (!toastText) return;
    const timer = window.setTimeout(() => setToastText(null), 2600);
    return () => window.clearTimeout(timer);
  }, [toastText]);

  const bagCount = useMemo(
    () => bagItems.reduce((sum, item) => sum + item.quantity, 0),
    [bagItems],
  );

  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter((product) => {
      if (category !== ProductCategory.All && product.category !== category) {
        return false;
      }
      if (
        season !== SeasonFilter.All &&
        product.season !== 'Year-Round' &&
        product.season !== season
      ) {
        return false;
      }
      if (activePaletteId && product.paletteId !== activePaletteId) {
        return false;
      }
      return true;
    });
  }, [category, season, activePaletteId]);

  const activePalette = useMemo(
    () => COLOR_PALETTES.find((p) => p.id === activePaletteId) || null,
    [activePaletteId],
  );

  const handleAddToBag = (product: Product, colorway: Colorway, option: string) => {
    const key = `${product.id}::${colorway.name}::${option}`;
    setBagItems((prev) => {
      const existing = prev.find((item) => item.key === key);
      if (existing) {
        return prev.map((item) =>
          item.key === key ? { ...item, quantity: item.quantity + 1 } : item,
        );
      }
      return [
        ...prev,
        {
          key,
          productId: product.id,
          title: product.title,
          category: product.category,
          selectedColorway: colorway,
          selectedOption: option,
          quantity: 1,
          unitUsd: product.priceUsd,
          unitPkr: product.pricePkr,
          image: product.image,
          specSwatches: product.specVisual?.swatches,
        },
      ];
    });
    showToast(`Added ${product.title} to your bag`);
  };

  const handleQuickAdd = (product: Product) => {
    handleAddToBag(product, product.colorways[0], product.options[0]);
  };

  const handleUpdateQty = (key: string, delta: number) => {
    setBagItems((prev) =>
      prev
        .map((item) => (item.key === key ? { ...item, quantity: item.quantity + delta } : item))
        .filter((item) => item.quantity > 0),
    );
  };

  const handleRemoveItem = (key: string) => {
    setBagItems((prev) => prev.filter((item) => item.key !== key));
  };

  const handleClearFilters = () => {
    setCategory(ProductCategory.All);
    setSeason(SeasonFilter.All);
    setActivePaletteId(null);
  };

  return (
    <div id="top" className="min-h-screen flex flex-col bg-[#F7F8F7] text-[#1F2421]">
      {bannerVisible && (
        <div className="bg-[#355C68] text-white text-xs h-9 px-4 flex items-center justify-center relative">
          <p className="truncate pr-7">
            2026 Cloud Dancer &amp; Patina Blue Edit · Cash on Delivery in Pakistan &amp; worldwide USD shipping
          </p>
          <button
            type="button"
            onClick={() => setBannerVisible(false)}
            aria-label="Dismiss announcement"
            className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1.5 text-white/80 hover:text-white transition-colors"
          >
            <X className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>
      )}

      <Navbar bagCount={bagCount} onOpenBag={() => setIsBagOpen(true)} />

      <main className="flex-1">
        <section className="max-w-6xl mx-auto px-5 sm:px-8 pt-10 pb-14 lg:pt-14 lg:pb-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
            <div className="lg:col-span-5 flex flex-col justify-center gap-6 py-2">
              <p className="text-xs font-medium tracking-wide text-[#5B645F]">
                Handmade Studio · 2026 Seasonal Edit
              </p>

              <h1 className="font-display text-[clamp(2.35rem,4.4vw,3.65rem)] font-medium leading-[1.08] tracking-tight text-[#1F2421] text-balance">
                Modern crochet, shaped for quiet living
              </h1>

              <p className="text-[15px] sm:text-base text-[#5B645F] leading-relaxed max-w-[46ch]">
                Small-batch everlasting bouquets, granny square bags, amigurumi keychains, home
                decor, and winter apparel crafted by hand. Order seamlessly in PKR or USD via WhatsApp.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <a
                  href="#shop"
                  className="inline-flex items-center justify-center gap-2 min-h-[46px] px-6 py-3 text-sm font-semibold text-white bg-[#355C68] hover:bg-[#284751] rounded-md transition-colors whitespace-nowrap"
                >
                  <span>Shop Collection</span>
                  <ArrowDownRight className="w-4 h-4" aria-hidden="true" />
                </a>

                <a
                  href="#palettes"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-[#1F2421] hover:text-[#355C68] underline underline-offset-4 transition-colors whitespace-nowrap"
                >
                  <span>2026 Palettes</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="aspect-[16/10] lg:aspect-auto lg:h-full w-full overflow-hidden rounded-lg bg-[#EFF2F0] border border-[#E2E6E3]">
                {!heroImgFailed ? (
                  <img
                    src={HERO_MEDIA.src}
                    alt={HERO_MEDIA.alt}
                    referrerPolicy="no-referrer"
                    onError={() => setHeroImgFailed(true)}
                    className="w-full h-full object-cover object-center"
                  />
                ) : (
                  <div className="w-full h-full min-h-[300px] flex flex-col justify-end p-8 bg-gradient-to-br from-[#EFF2F0] via-[#E4EAE4] to-[#B9CBD0]/40">
                    <p className="font-display text-2xl text-[#1F2421]">
                      Cloud Dancer &amp; Patina Blue Collection
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="mt-10 pt-7 border-t border-[#E2E6E3] grid grid-cols-2 lg:grid-cols-4 gap-6 text-sm">
            <div>
              <p className="font-semibold text-[#1F2421]">100% Handmade Studio</p>
              <p className="text-xs text-[#5B645F] mt-1">Soft cotton &amp; merino wool blends</p>
            </div>
            <div>
              <p className="font-semibold text-[#1F2421]">Gift-Ready Wrapping</p>
              <p className="text-xs text-[#5B645F] mt-1">Linen kraft wrap &amp; custom notes</p>
            </div>
            <div>
              <p className="font-semibold text-[#1F2421]">PKR &amp; USD Pricing</p>
              <p className="text-xs text-[#5B645F] mt-1">COD in Pakistan · Global shipping</p>
            </div>
            <div>
              <p className="font-semibold text-[#1F2421]">Direct WhatsApp Order</p>
              <p className="text-xs text-[#5B645F] mt-1">Personal confirmation before payment</p>
            </div>
          </div>
        </section>

        <section id="shop" className="py-16 sm:py-20 border-t border-[#E2E6E3]">
          <div className="max-w-6xl mx-auto px-5 sm:px-8">
            <div className="flex flex-col gap-6 mb-10">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                <div className="space-y-2">
                  <p className="text-xs font-medium tracking-wide text-[#5B645F]">
                    Shop Catalog · {filteredProducts.length} items
                  </p>
                  <h2 className="font-display text-3xl sm:text-4xl font-medium tracking-tight text-[#1F2421]">
                    Handmade crochet bestsellers
                  </h2>
                </div>

                <div className="flex items-center gap-3 self-start md:self-auto">
                  <span className="text-xs text-[#5B645F] whitespace-nowrap">Currency</span>
                  <div
                    role="group"
                    aria-label="Choose storefront currency"
                    className="inline-flex p-1 rounded-md bg-[#EFF2F0] border border-[#E2E6E3]"
                  >
                    {[Currency.PKR, Currency.USD].map((code) => (
                      <button
                        key={code}
                        type="button"
                        onClick={() => setCurrency(code)}
                        className={`min-h-[34px] px-3.5 py-1 text-xs font-semibold rounded transition-colors whitespace-nowrap ${
                          currency === code
                            ? 'bg-[#FFFFFF] text-[#1F2421] shadow-xs'
                            : 'text-[#5B645F] hover:text-[#1F2421]'
                        }`}
                      >
                        {code}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b border-[#E2E6E3]">
                <div
                  role="tablist"
                  aria-label="Filter products by category"
                  className="inline-flex flex-wrap items-center gap-1.5 p-1 rounded-md bg-[#EFF2F0] self-start"
                >
                  {Object.values(ProductCategory).map((cat) => {
                    const active = category === cat;
                    return (
                      <button
                        key={cat}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => setCategory(cat)}
                        className={`min-h-[38px] px-4 py-1.5 text-xs font-semibold rounded transition-colors whitespace-nowrap ${
                          active
                            ? 'bg-[#FFFFFF] text-[#1F2421] shadow-xs'
                            : 'text-[#5B645F] hover:text-[#1F2421]'
                        }`}
                      >
                        {cat}
                      </button>
                    );
                  })}
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <div className="inline-flex items-center gap-1 p-1 rounded-md bg-[#FFFFFF] border border-[#E2E6E3]">
                    {Object.values(SeasonFilter).map((s) => {
                      const active = season === s;
                      return (
                        <button
                          key={s}
                          type="button"
                          onClick={() => setSeason(s)}
                          className={`min-h-[34px] px-3 py-1 text-xs font-medium rounded transition-colors whitespace-nowrap ${
                            active
                              ? 'bg-[#355C68] text-white'
                              : 'text-[#5B645F] hover:text-[#1F2421]'
                          }`}
                        >
                          {s}
                        </button>
                      );
                    })}
                  </div>

                  {activePalette && (
                    <button
                      type="button"
                      onClick={() => setActivePaletteId(null)}
                      className="inline-flex items-center gap-1.5 min-h-[38px] px-3 py-1.5 text-xs font-medium text-[#1F2421] bg-[#FFFFFF] border border-[#355C68] rounded-md hover:bg-[#EFF2F0] transition-colors whitespace-nowrap"
                    >
                      <span>Palette: {activePalette.title}</span>
                      <X className="w-3.5 h-3.5 text-[#355C68]" aria-hidden="true" />
                    </button>
                  )}
                </div>
              </div>
            </div>

            {filteredProducts.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7">
                {filteredProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    currency={currency}
                    onSelect={setSelectedProduct}
                    onQuickAdd={handleQuickAdd}
                  />
                ))}
              </div>
            ) : (
              <div className="py-16 px-6 text-center bg-[#FFFFFF] border border-[#E2E6E3] rounded-lg space-y-4">
                <h3 className="font-display text-2xl font-medium text-[#1F2421]">
                  No pieces match those filters
                </h3>
                <p className="text-sm text-[#5B645F] max-w-md mx-auto">
                  Try widening your season or palette selection to explore the full 2026 collection.
                </p>
                <button
                  type="button"
                  onClick={handleClearFilters}
                  className="inline-flex items-center justify-center min-h-[42px] px-5 py-2.5 text-sm font-semibold text-white bg-[#355C68] hover:bg-[#284751] rounded-md transition-colors"
                >
                  Clear Filters
                </button>
              </div>
            )}
          </div>
        </section>

        <PaletteSection
          activePaletteId={activePaletteId}
          onSelectPalette={setActivePaletteId}
        />

        <GalleryReviewsSection />
      </main>

      <Footer />

      <ProductDetailModal
        product={selectedProduct}
        currency={currency}
        onClose={() => setSelectedProduct(null)}
        onAddToBag={handleAddToBag}
      />

      <CartDrawer
        isOpen={isBagOpen}
        items={bagItems}
        currency={currency}
        onChangeCurrency={setCurrency}
        onClose={() => setIsBagOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onClearBag={() => setBagItems([])}
      />

      {toastText && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-6 left-1/2 -translate-x-1/2 z-40 inline-flex items-center gap-2.5 px-4 py-2.5 rounded-md bg-[#1F2421] text-white text-xs font-medium shadow-lg animate-fade-in whitespace-nowrap"
        >
          <Check className="w-3.5 h-3.5 text-[#B9CBD0]" aria-hidden="true" />
          <span>{toastText}</span>
          <button
            type="button"
            onClick={() => {
              setToastText(null);
              setIsBagOpen(true);
            }}
            className="ml-1 underline underline-offset-4 text-[#B9CBD0] hover:text-white"
          >
            View Bag
          </button>
        </div>
      )}
    </div>
  );
}
