import Image from 'next/image';
import CheckoutButton from '@/components/CheckoutButton';
import Navigation from '@/components/Navigation';
import { getCoreProduct } from '@/lib/shopify';
import { formatMoney, LOCAL_IMAGES, pickPrimaryVariant, tierPriceMultiplier } from '@/lib/productState';

export default async function SessionPage() {
  const product = await getCoreProduct();
  const variant = pickPrimaryVariant(product);
  const image = product.featuredImage?.url ?? LOCAL_IMAGES.product;

  return (
    <main className="min-h-screen bg-obsidian text-bone">
      <Navigation />
      <section className="mx-auto grid min-h-screen max-w-7xl gap-10 px-6 pb-16 pt-32 md:grid-cols-[1.08fr_.92fr] md:px-10">
        <div className="relative min-h-[540px] overflow-hidden bg-ink shadow-vault">
          <Image src={image} alt={product.featuredImage?.altText ?? product.title} fill priority sizes="(min-width: 768px) 55vw, 100vw" className="object-cover" />
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent p-7">
            <p className="text-[11px] uppercase tracking-[.35em] text-champagne">Single Product Focus</p>
            <h1 className="mt-2 font-display text-5xl md:text-7xl">{product.title}</h1>
          </div>
        </div>
        <aside className="flex items-center">
          <div className="glass-panel w-full p-7 md:p-10">
            <p className="text-xs uppercase tracking-[.42em] text-champagne">{product.tier} Allocation</p>
            <h2 className="mt-5 font-display text-5xl leading-none">Secure the ritual.</h2>
            <p className="mt-6 leading-8 text-bone/68">{product.description}</p>
            <div className="my-8 h-px bg-gradient-to-r from-champagne/50 to-transparent" />
            <dl className="grid gap-5 text-sm">
              <div className="flex justify-between gap-6"><dt className="text-bone/50">Variant</dt><dd className="text-right">{variant?.title ?? 'Connect Shopify variant'}</dd></div>
              <div className="flex justify-between gap-6"><dt className="text-bone/50">Price</dt><dd className="text-right text-xl text-champagne">{formatMoney(variant?.price)}</dd></div>
              <div className="flex justify-between gap-6"><dt className="text-bone/50">Pricing logic</dt><dd className="max-w-xs text-right">{tierPriceMultiplier(product.tier)}</dd></div>
              <div className="flex justify-between gap-6"><dt className="text-bone/50">Availability</dt><dd>{variant?.availableForSale ? 'Available in Shopify' : 'Awaiting Shopify inventory'}</dd></div>
            </dl>
            <div className="mt-9">
              <CheckoutButton variantId={variant?.id} disabled={!variant?.availableForSale} />
            </div>
            <p className="mt-5 text-xs leading-6 text-bone/45">Checkout is created through the Shopify Storefront API and redirects only to the returned checkout.webUrl.</p>
          </div>
        </aside>
      </section>
    </main>
  );
}
