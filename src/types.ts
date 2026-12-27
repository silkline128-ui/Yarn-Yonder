export enum Currency {
  PKR = 'PKR',
  USD = 'USD',
}

export enum ProductCategory {
  All = 'All',
  FlowersPlants = 'Flowers & Plants',
  BagsPouches = 'Bags & Pouches',
  KeychainsPlushies = 'Keychains & Plushies',
  HomeDecor = 'Home Decor',
  WinterApparel = 'Winter & Apparel',
}

export enum SeasonFilter {
  All = 'All Seasons',
  SpringSummer = 'Spring & Summer',
  FallWinter = 'Fall & Winter',
}

export enum PaymentMethod {
  BankTransfer = 'Local Bank Transfer (PKR)',
  InternationalTransfer = 'International Bank / Wise (USD)',
}

export type PaletteId = 'cloud-dancer' | 'patina-blue' | 'sun-baked-clay' | 'frosted-sage';

export interface Colorway {
  name: string;
  hex: string;
}

export interface SpecCardVisual {
  label: string;
  hookSize: string;
  skillLevel: string;
  yardage: string;
  swatches: Colorway[];
  patternMotif: 'grid' | 'arch' | 'waves' | 'diamond';
}

export interface Product {
  id: string;
  sku: string;
  title: string;
  category: Exclude<ProductCategory, ProductCategory.All>;
  season: Exclude<SeasonFilter, SeasonFilter.All> | 'Year-Round';
  paletteId: PaletteId;
  availability: 'Ready to Ship' | 'Made to Order' | 'Limited Run';
  priceUsd: number;
  pricePkr: number;
  shortDescription: string;
  story: string;
  fiber: string;
  weight: string;
  hookAndGauge: string;
  careNote: string;
  turnaround: string;
  colorways: Colorway[];
  options: string[];
  optionLabel: string;
  image?: string;
  imageAlt?: string;
  imageFit?: 'cover' | 'contain';
  imagePosition?: string;
  specVisual?: SpecCardVisual;
}

export interface ColorPalette {
  id: PaletteId;
  title: string;
  seasonTag: string;
  description: string;
  pairings: string;
  swatches: Colorway[];
}

export interface GalleryCreation {
  id: string;
  title: string;
  season: string;
  paletteName: string;
  paletteId: PaletteId;
  commissionLeadTime: string;
  caption: string;
  details: string;
  image?: string;
  imageAlt?: string;
  swatchFallback: Colorway[];
}

export interface CustomerReview {
  id: string;
  name: string;
  location: string;
  productPurchased: string;
  rating: number;
  date: string;
  quote: string;
}

export interface CartItem {
  key: string;
  productId: string;
  title: string;
  category: Product['category'];
  selectedColorway: Colorway;
  selectedOption: string;
  quantity: number;
  unitUsd: number;
  unitPkr: number;
  image?: string;
  specSwatches?: Colorway[];
}

export interface CheckoutFormState {
  fullName: string;
  cityAndCountry: string;
  paymentMethod: PaymentMethod;
  notes: string;
}
