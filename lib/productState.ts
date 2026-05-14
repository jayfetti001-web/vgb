export type ProductTier = 'CORE' | 'DROP' | 'VIP';

export type Money = { amount: string; currencyCode: string };
export type ShopifyImage = { url: string; altText: string | null; width?: number | null; height?: number | null };
export type ShopifyVariant = {
  id: string;
  title: string;
  availableForSale: boolean;
  quantityAvailable?: number | null;
  price: Money;
  selectedOptions?: { name: string; value: string }[];
};
export type ShopifyProduct = {
  id: string;
  handle: string;
  title: string;
  description: string;
  tags: string[];
  featuredImage?: ShopifyImage | null;
  images: ShopifyImage[];
  variants: ShopifyVariant[];
  tier: ProductTier;
  localImage: string;
};

export const LOCAL_IMAGES = {
  hero: '/img/fetti-og/hero-ritual.svg',
  product: '/img/fetti-og/product-cannagar.svg',
  artifact: '/img/fetti-og/artifact-case.svg',
  lounge: '/img/fetti-og/lounge-session.svg',
  vault: '/img/fetti-og/vault-allocation.svg',
  ritual: '/img/fetti-og/ritual-table.svg'
} as const;

export function classifyProduct(tags: string[] = []): ProductTier {
  const normalized = tags.map((tag) => tag.toLowerCase());
  if (normalized.includes('fetti-vip')) return 'VIP';
  if (normalized.includes('fetti-drop')) return 'DROP';
  return 'CORE';
}

export function tierPriceMultiplier(tier: ProductTier) {
  if (tier === 'VIP') return 'Inner Circle premium: +50–120% by allocation';
  if (tier === 'DROP') return 'Drop premium: +20–50% by allocation';
  return 'Core ritual: base allocation price';
}

export function formatMoney(money?: Money) {
  if (!money) return 'Price unavailable';
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: money.currencyCode
  }).format(Number(money.amount));
}

export function pickPrimaryVariant(product?: ShopifyProduct) {
  return product?.variants.find((variant) => variant.availableForSale) ?? product?.variants[0];
}

export const fallbackCoreProduct: ShopifyProduct = {
  id: 'local-fetti-og-core',
  handle: 'fetti-og-cannagar',
  title: 'FETTI OG Cannagar',
  description: 'A slow-burn luxury cannagar rolled for after-hours ceremony, private tables, and collected moments.',
  tags: ['fetti-core'],
  featuredImage: null,
  images: [],
  variants: [],
  tier: 'CORE',
  localImage: LOCAL_IMAGES.product
};

export const fallbackDropProducts: ShopifyProduct[] = [
  {
    ...fallbackCoreProduct,
    id: 'local-fetti-og-vault',
    handle: 'fetti-og-vault-allocation',
    title: 'Vault Allocation',
    description: 'A reserved drop-format bundle for members who want the full ritual kit without public theatrics.',
    tags: ['fetti-drop'],
    tier: 'DROP',
    localImage: LOCAL_IMAGES.vault
  },
  {
    ...fallbackCoreProduct,
    id: 'local-fetti-og-inner-circle',
    handle: 'fetti-og-inner-circle',
    title: 'Inner Circle Reserve',
    description: 'Private allocation built for collectors, hosts, and high-trust rooms.',
    tags: ['fetti-vip'],
    tier: 'VIP',
    localImage: LOCAL_IMAGES.artifact
  }
];
