import Image from 'next/image';
import Link from 'next/link';
import Navigation from '@/components/Navigation';
import { getCoreProduct } from '@/lib/shopify';
import { LOCAL_IMAGES } from '@/lib/productState';

export default async function HomePage() {
  const product = await getCoreProduct();
  const heroSrc = product.featuredImage?.url ?? LOCAL_IMAGES.hero;

  return (
    <main className="min-h-screen bg-obsidian text-bone">
      <Navigation />
      <section className="relative flex min-h-screen items-center overflow-hidden px-6 pt-28 md:px-10">
        <Image src={heroSrc} alt={product.featuredImage?.altText ?? 'FETTI OG product hero'} fill priority sizes="100vw" className="object-cover opacity-55" />
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/50 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-transparent to-black/60" />
        <div className="relative z-10 max-w-4xl">
          <p className="text-xs uppercase tracking-[.6em] text-champagne">FETTI OG</p>
          <h1 className="mt-5 font-display text-6xl leading-[.86] md:text-9xl">The After-Hours Ritual</h1>
          <p className="mt-7 max-w-2xl text-lg leading-8 text-bone/72">A cinematic cannagar experience engineered for quiet rooms, ritual pacing, and collectors who value craft over noise.</p>
          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <Link href="/session" className="bg-bone px-8 py-4 text-center text-xs font-bold uppercase tracking-[.28em] text-obsidian hover:bg-champagne">Enter Session</Link>
            <Link href="/archives" className="luxury-border px-8 py-4 text-center text-xs font-bold uppercase tracking-[.28em] text-bone hover:border-bone/70">View Archives</Link>
          </div>
        </div>
        <div className="glass-panel absolute bottom-6 right-6 z-10 hidden max-w-sm p-6 lg:block">
          <p className="text-[11px] uppercase tracking-[.3em] text-champagne">Inner Circle Access</p>
          <h2 className="mt-3 font-display text-3xl">Reserve the private list.</h2>
          <form className="mt-5 flex gap-2">
            <input aria-label="Email" type="email" placeholder="email@domain.com" className="min-w-0 flex-1 border border-white/10 bg-black/45 px-4 py-3 text-sm outline-none focus:border-champagne/60" />
            <button className="bg-champagne px-4 py-3 text-xs font-bold uppercase tracking-[.18em] text-black">Join</button>
          </form>
        </div>
        <div className="glass-panel fixed bottom-5 left-5 z-40 max-w-sm p-5 shadow-vault">
          <p className="text-[10px] uppercase tracking-[.32em] text-champagne">10% First Session</p>
          <h2 className="mt-2 font-display text-2xl">Inner Circle Access</h2>
          <p className="mt-2 text-xs leading-5 text-bone/58">Join the private list for allocation notes and launch courtesy access.</p>
          <form className="mt-4 flex gap-2">
            <input aria-label="Popup email" type="email" placeholder="email@domain.com" className="min-w-0 flex-1 border border-white/10 bg-black/45 px-3 py-3 text-xs outline-none focus:border-champagne/60" />
            <button className="bg-bone px-3 py-3 text-[10px] font-bold uppercase tracking-[.16em] text-black">Join</button>
          </form>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-8 px-6 py-24 md:grid-cols-3 md:px-10">
        {[
          ['01', 'Mindset', 'No fake urgency. No spectacle. Just verified access to a deliberately paced ritual.'],
          ['02', 'Material', 'Every touchpoint is composed around weight, contrast, flame, and the hush of private luxury.'],
          ['03', 'Allocation', 'Core sessions remain available; drops and VIP reserves follow Shopify tags and real variants.']
        ].map(([number, title, copy]) => (
          <article key={title} className="luxury-border bg-white/[.025] p-8">
            <p className="text-xs tracking-[.4em] text-champagne">{number}</p>
            <h2 className="mt-8 font-display text-4xl">{title}</h2>
            <p className="mt-4 text-sm leading-7 text-bone/62">{copy}</p>
          </article>
        ))}
      </section>

      <section className="mx-auto grid max-w-7xl gap-8 px-6 pb-24 md:grid-cols-2 md:px-10">
        <div className="relative min-h-[520px] overflow-hidden">
          <Image src={LOCAL_IMAGES.lounge} alt="FETTI OG lounge lifestyle session" fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
        </div>
        <div className="flex items-center bg-radial-lux p-8 md:p-14">
          <div>
            <p className="text-xs uppercase tracking-[.42em] text-champagne">Private Signal</p>
            <h2 className="mt-5 font-display text-5xl leading-none md:text-7xl">Inner Circle Access</h2>
            <p className="mt-6 max-w-xl text-bone/68">Join for allocation notes, early reserve windows, and a 10% first-session courtesy when Shopify discounting is configured.</p>
            <form className="mt-8 flex max-w-lg flex-col gap-3 sm:flex-row">
              <input aria-label="Email capture" type="email" placeholder="email@domain.com" className="flex-1 border border-white/10 bg-black/45 px-5 py-4 outline-none focus:border-champagne/60" />
              <button className="bg-bone px-6 py-4 text-xs font-bold uppercase tracking-[.22em] text-black">Request Access</button>
            </form>
          </div>
        </div>
      </section>
    </main>
  );
}
