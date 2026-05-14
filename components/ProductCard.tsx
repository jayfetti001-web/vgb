import Image from 'next/image';
import Link from 'next/link';
import { formatMoney, pickPrimaryVariant, ShopifyProduct, tierPriceMultiplier } from '@/lib/productState';

export default function ProductCard({ product }: { product: ShopifyProduct }) {
  const variant = pickPrimaryVariant(product);
  const src = product.featuredImage?.url ?? product.localImage;

  return (
    <article className="group glass-panel overflow-hidden">
      <div className="relative aspect-[4/5] overflow-hidden bg-ink">
        <Image src={src} alt={product.featuredImage?.altText ?? product.title} fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover transition duration-700 group-hover:scale-105" />
        <div className="absolute left-4 top-4 border border-champagne/35 bg-black/55 px-3 py-1 text-[10px] uppercase tracking-[.22em] text-champagne">{product.tier}</div>
      </div>
      <div className="p-6">
        <h3 className="font-display text-3xl">{product.title}</h3>
        <p className="mt-3 line-clamp-3 min-h-16 text-sm leading-6 text-bone/64">{product.description}</p>
        <div className="mt-5 flex items-end justify-between gap-4">
          <div>
            <p className="text-lg text-champagne">{formatMoney(variant?.price)}</p>
            <p className="mt-1 text-[11px] uppercase tracking-[.16em] text-bone/42">{tierPriceMultiplier(product.tier)}</p>
          </div>
          <Link href="/session" className="text-xs uppercase tracking-[.2em] text-bone underline decoration-champagne/50 underline-offset-8">View</Link>
        </div>
      </div>
    </article>
  );
}
