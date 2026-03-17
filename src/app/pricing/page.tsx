import { PricingClient } from './_components/pricing-client';

export default function PricingPage() {
  return (
    <div className="container mx-auto max-w-5xl py-8">
      <header className="mb-8 text-center">
        <h1 className="font-headline text-5xl font-bold">Choose Your Plan</h1>
        <p className="mt-4 text-lg text-muted-foreground">
          Unlock more power and creativity with our premium tiers.
          <br />
          <span className="text-sm">(Note: Subscriptions are temporarily unavailable.)</span>
        </p>
      </header>
      <main>
        <PricingClient />
      </main>
    </div>
  );
}
