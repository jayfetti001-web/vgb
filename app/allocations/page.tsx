import Navigation from '@/components/Navigation';
import ProductCard from '@/components/ProductCard';
import { getDropProducts } from '@/lib/shopify';

export default async function AllocationsPage() {
  const products = await getDropProducts();

  return (
    <main className="min-h-screen bg-obsidian text-bone">
      <Navigation />
      <section className="mx-auto max-w-7xl px-6 pb-20 pt-32 md:px-10">
        <p className="text-xs uppercase tracking-[.5em] text-champagne">Vault System</p>
        <div className="mt-5 grid gap-8 md:grid-cols-[1fr_.7fr] md:items-end">
          <h1 className="font-display text-6xl leading-none md:text-8xl">Allocations without theatrics.</h1>
          <p className="text-lg leading-8 text-bone/65">Drops are classified from Shopify tags. Scarcity messaging reflects allocation posture without fake countdowns or manufactured pressure.</p>
        </div>
        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => <ProductCard key={product.id} product={product} />)}
        </div>
      </section>
    </main>
  );
}
