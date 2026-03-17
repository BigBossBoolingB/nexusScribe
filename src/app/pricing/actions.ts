'use server';

import Stripe from 'stripe';
import { tiers, type Tier } from '@/lib/tiers';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: '2024-06-20',
});

export async function createCheckoutSession(
  userId: string,
  tier: Tier
): Promise<{ sessionId: string } | { error: string }> {
  if (!userId) {
    return { error: 'You must be logged in to subscribe.' };
  }

  const priceId = tiers[tier]?.priceId;

  if (!priceId) {
    return { error: 'This pricing tier is not available for purchase.' };
  }

  const appUrl = process.env.NEXT_PUBLIC_APP_URL;

  try {
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      mode: 'subscription',
      client_reference_id: userId,
      line_items: [
        {
          price: priceId,
          quantity: 1,
        },
      ],
      // For production, you would set up a webhook to handle successful payments.
      // For this example, we'll redirect to the homepage. A real app would
      // likely have a dedicated success page.
      success_url: `${appUrl}/?payment=success`,
      cancel_url: `${appUrl}/pricing`,
      subscription_data: {
        // This metadata will be retrievable on the subscription object
        // and can be used by your webhook.
        metadata: {
          userId: userId,
          tier: tier
        }
      }
    });

    if (!session.id) {
      return { error: 'Could not create a checkout session.' };
    }

    return { sessionId: session.id };
  } catch (error) {
    console.error('Stripe Checkout Error:', error);
    const message = error instanceof Error ? error.message : 'An unexpected error occurred.';
    return { error: `Failed to create checkout session: ${message}` };
  }
}
