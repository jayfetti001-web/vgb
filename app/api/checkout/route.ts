import { NextRequest, NextResponse } from 'next/server';
import { createCheckout, hasShopifyConfig } from '@/lib/shopify';

export async function POST(request: NextRequest) {
  if (request.cookies.get('fetti_age_verified')?.value !== 'true') {
    return NextResponse.json({ error: 'Age verification is required before checkout.' }, { status: 401 });
  }

  if (!hasShopifyConfig) {
    return NextResponse.json({ error: 'Shopify environment variables are not configured.' }, { status: 503 });
  }

  try {
    const body = (await request.json()) as { variantId?: string; quantity?: number };
    if (!body.variantId) return NextResponse.json({ error: 'variantId is required.' }, { status: 400 });
    const checkout = await createCheckout(body.variantId, body.quantity ?? 1);
    return NextResponse.json({ webUrl: checkout.webUrl });
  } catch (error) {
    return NextResponse.json({ error: error instanceof Error ? error.message : 'Unable to create checkout.' }, { status: 500 });
  }
}
