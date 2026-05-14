'use client';

import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { LOCAL_IMAGES } from '@/lib/productState';

export default function AgeGate() {
  const router = useRouter();

  function accept() {
    document.cookie = 'fetti_age_verified=true; Path=/; Max-Age=2592000; SameSite=Lax; Secure';
    router.replace('/home');
    router.refresh();
  }

  function deny() {
    window.location.href = 'https://www.google.com';
  }

  return (
    <main className="relative min-h-screen overflow-hidden bg-obsidian text-bone">
      <Image src={LOCAL_IMAGES.hero} alt="FETTI OG cinematic smoke and cannagar" fill priority sizes="100vw" className="object-cover opacity-45" />
      <div className="smoke-layer absolute inset-0" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0,rgba(0,0,0,.35)_42%,rgba(0,0,0,.92)_100%)]" />
      <section className="relative z-10 flex min-h-screen items-center justify-center px-6 py-20">
        <div className="glass-panel max-w-2xl px-7 py-10 text-center shadow-vault md:px-14 md:py-14">
          <p className="mb-5 text-xs uppercase tracking-[.55em] text-champagne">FETTI OG</p>
          <h1 className="font-display text-5xl leading-none md:text-7xl">The After-Hours Ritual</h1>
          <p className="mx-auto mt-6 max-w-xl text-sm leading-7 text-bone/72 md:text-base">
            This private allocation is intended only for adults 21 years of age or older. Entry requires confirmation before any product route is served.
          </p>
          <div className="mt-9 grid gap-3 sm:grid-cols-2">
            <button onClick={accept} className="bg-bone px-6 py-4 text-xs font-bold uppercase tracking-[.28em] text-obsidian transition hover:bg-champagne">
              Yes, I am 21+
            </button>
            <button onClick={deny} className="luxury-border px-6 py-4 text-xs font-bold uppercase tracking-[.28em] text-bone transition hover:border-bone/70">
              No
            </button>
          </div>
          <p className="mt-6 text-[11px] uppercase tracking-[.28em] text-bone/45">Strict age gate enforced server-side</p>
        </div>
      </section>
    </main>
  );
}
