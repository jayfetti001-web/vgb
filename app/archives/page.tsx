'use client';

import Image from 'next/image';
import { useState } from 'react';
import Navigation from '@/components/Navigation';
import { LOCAL_IMAGES } from '@/lib/productState';

const archives = [
  { src: LOCAL_IMAGES.ritual, category: 'Ritual', title: 'Table Ceremony', span: 'md:row-span-2' },
  { src: LOCAL_IMAGES.product, category: 'Artifact', title: 'Core Cannagar', span: '' },
  { src: LOCAL_IMAGES.lounge, category: 'Session', title: 'After-Hours Lounge', span: 'md:col-span-2' },
  { src: LOCAL_IMAGES.artifact, category: 'Artifact', title: 'Reserve Case', span: '' },
  { src: LOCAL_IMAGES.vault, category: 'Ritual', title: 'Vault Pull', span: '' },
  { src: LOCAL_IMAGES.hero, category: 'Session', title: 'Smoke Study', span: 'md:col-span-2' }
];

export default function ArchivesPage() {
  const [active, setActive] = useState<(typeof archives)[number] | null>(null);

  return (
    <main className="min-h-screen bg-obsidian text-bone">
      <Navigation />
      <section className="mx-auto max-w-7xl px-6 pb-20 pt-32 md:px-10">
        <p className="text-xs uppercase tracking-[.5em] text-champagne">Archives</p>
        <h1 className="mt-5 max-w-4xl font-display text-6xl leading-none md:text-8xl">Ritual / Session / Artifact</h1>
        <div className="mt-12 grid auto-rows-[320px] gap-5 md:grid-cols-4">
          {archives.map((item) => (
            <button key={`${item.category}-${item.title}`} onClick={() => setActive(item)} className={`group relative overflow-hidden bg-ink text-left ${item.span}`}>
              <Image src={item.src} alt={`${item.category}: ${item.title}`} fill sizes="(min-width: 768px) 25vw, 100vw" className="object-cover transition duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-transparent opacity-90" />
              <div className="absolute bottom-0 left-0 p-5">
                <p className="text-[10px] uppercase tracking-[.3em] text-champagne">{item.category}</p>
                <h2 className="mt-2 font-display text-3xl">{item.title}</h2>
                <p className="mt-2 text-xs uppercase tracking-[.18em] text-bone/48">Open lightbox preview</p>
              </div>
            </button>
          ))}
        </div>
      </section>
      {active ? (
        <div className="fixed inset-0 z-[80] flex items-center justify-center bg-black/88 p-5" role="dialog" aria-modal="true">
          <button aria-label="Close lightbox" onClick={() => setActive(null)} className="absolute right-5 top-5 border border-white/20 px-4 py-2 text-xs uppercase tracking-[.2em] text-bone">Close</button>
          <div className="relative h-[82vh] w-full max-w-6xl overflow-hidden border border-champagne/25 bg-ink">
            <Image src={active.src} alt={`${active.category}: ${active.title}`} fill sizes="100vw" className="object-contain" />
          </div>
        </div>
      ) : null}
    </main>
  );
}
