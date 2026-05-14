'use client';

import { useState } from 'react';

export default function CheckoutButton({ variantId, disabled }: { variantId?: string; disabled?: boolean }) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function secureAllocation() {
    if (!variantId) {
      setError('No Shopify variant is available for checkout. Connect a fetti-core product variant in Shopify.');
      return;
    }
    setLoading(true);
    setError(null);
    try {
      const response = await fetch('/api/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ variantId, quantity: 1 })
      });
      const data = (await response.json()) as { webUrl?: string; error?: string };
      if (!response.ok || !data.webUrl) throw new Error(data.error ?? 'Checkout could not be created');
      window.location.assign(data.webUrl);
    } catch (checkoutError) {
      setError(checkoutError instanceof Error ? checkoutError.message : 'Checkout could not be created');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div>
      <button disabled={disabled || loading} onClick={secureAllocation} className="w-full bg-bone px-8 py-5 text-xs font-black uppercase tracking-[.32em] text-obsidian transition hover:bg-champagne disabled:cursor-not-allowed disabled:opacity-45">
        {loading ? 'Securing…' : 'Secure Allocation'}
      </button>
      {error ? <p className="mt-3 text-sm text-red-300">{error}</p> : null}
    </div>
  );
}
