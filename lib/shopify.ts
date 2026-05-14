import { PRODUCTS_QUERY, PRODUCT_BY_HANDLE_QUERY } from './queries';
import { CHECKOUT_CREATE_MUTATION } from './mutations';
import { classifyProduct, fallbackCoreProduct, fallbackDropProducts, LOCAL_IMAGES, ShopifyProduct } from './productState';

type ShopifyEdge<T> = { node: T };
type RawProduct = Omit<ShopifyProduct, 'images' | 'variants' | 'tier' | 'localImage'> & {
  images?: { edges: ShopifyEdge<ShopifyProduct['images'][number]>[] };
  variants?: { edges: ShopifyEdge<ShopifyProduct['variants'][number]>[] };
};

type ShopifyResponse<T> = { data?: T; errors?: { message: string }[] };

const domain = process.env.SHOPIFY_STORE_DOMAIN;
const token = process.env.SHOPIFY_STOREFRONT_ACCESS_TOKEN;
const apiVersion = process.env.SHOPIFY_API_VERSION ?? '2024-04';

export const hasShopifyConfig = Boolean(domain && token);

function endpoint() {
  if (!domain) throw new Error('SHOPIFY_STORE_DOMAIN is required');
  return `https://${domain}/api/${apiVersion}/graphql.json`;
}

export async function shopifyFetch<T>({ query, variables, cache = 'no-store' }: { query: string; variables?: Record<string, unknown>; cache?: RequestCache }): Promise<T> {
  if (!token) throw new Error('SHOPIFY_STOREFRONT_ACCESS_TOKEN is required');

  const response = await fetch(endpoint(), {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'X-Shopify-Storefront-Access-Token': token
    },
    body: JSON.stringify({ query, variables }),
    cache
  });

  if (!response.ok) throw new Error(`Shopify Storefront API failed with ${response.status}`);
  const json = (await response.json()) as ShopifyResponse<T>;
  if (json.errors?.length) throw new Error(json.errors.map((error) => error.message).join('; '));
  if (!json.data) throw new Error('Shopify Storefront API returned no data');
  return json.data;
}

function normalizeProduct(product: RawProduct, index = 0): ShopifyProduct {
  return {
    ...product,
    images: product.images?.edges.map((edge) => edge.node) ?? [],
    variants: product.variants?.edges.map((edge) => edge.node) ?? [],
    tier: classifyProduct(product.tags),
    localImage: Object.values(LOCAL_IMAGES)[index % Object.values(LOCAL_IMAGES).length]
  };
}

export async function getProducts(query?: string) {
  if (!hasShopifyConfig) return [fallbackCoreProduct, ...fallbackDropProducts];
  try {
    const data = await shopifyFetch<{ products: { edges: ShopifyEdge<RawProduct>[] } }>({
      query: PRODUCTS_QUERY,
      variables: { first: 12, query },
      cache: 'no-store'
    });
    const products = data.products.edges.map((edge, index) => normalizeProduct(edge.node, index));
    return products.length ? products : [fallbackCoreProduct, ...fallbackDropProducts];
  } catch (error) {
    console.error(error);
    return [fallbackCoreProduct, ...fallbackDropProducts];
  }
}

export async function getCoreProduct() {
  const products = await getProducts('tag:fetti-core');
  return products.find((product) => product.tier === 'CORE') ?? products[0] ?? fallbackCoreProduct;
}

export async function getDropProducts() {
  const products = await getProducts('(tag:fetti-drop) OR (tag:fetti-vip)');
  const filtered = products.filter((product) => product.tier !== 'CORE');
  return filtered.length ? filtered : fallbackDropProducts;
}

export async function getProductByHandle(handle: string) {
  if (!hasShopifyConfig) return fallbackCoreProduct.handle === handle ? fallbackCoreProduct : null;
  try {
    const data = await shopifyFetch<{ product: RawProduct | null }>({
      query: PRODUCT_BY_HANDLE_QUERY,
      variables: { handle },
      cache: 'no-store'
    });
    return data.product ? normalizeProduct(data.product) : null;
  } catch (error) {
    console.error(error);
    return null;
  }
}

export async function createCheckout(variantId: string, quantity = 1) {
  const data = await shopifyFetch<{
    checkoutCreate: {
      checkout: { id: string; webUrl: string } | null;
      checkoutUserErrors: { code?: string; field?: string[]; message: string }[];
    };
  }>({
    query: CHECKOUT_CREATE_MUTATION,
    variables: { input: { lineItems: [{ variantId, quantity }] } },
    cache: 'no-store'
  });

  const errors = data.checkoutCreate.checkoutUserErrors;
  if (errors.length) throw new Error(errors.map((error) => error.message).join('; '));
  if (!data.checkoutCreate.checkout?.webUrl) throw new Error('Shopify checkout did not return a webUrl');
  return data.checkoutCreate.checkout;
}
