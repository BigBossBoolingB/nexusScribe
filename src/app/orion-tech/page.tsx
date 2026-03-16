import { OrionTechClient } from './_components/orion-tech-client';
import { Shield } from 'lucide-react';

export default function OrionTechPage() {
  return (
    <div className="container mx-auto max-w-7xl py-8">
      <header className="mb-8 flex items-start gap-4">
        <span className="flex size-12 items-center justify-center rounded-lg bg-primary/10 text-primary">
            <Shield className="size-8" />
        </span>
        <div className="flex-1">
          <h1 className="font-headline text-4xl font-bold text-glitch relative" data-text="ORION_TECH_TRUTH_META">
            ORION_TECH_TRUTH_META
          </h1>
          <p className="text-lg text-muted-foreground">
            Displaying complex system status from a JSON entity.
          </p>
        </div>
      </header>
      <main>
        <OrionTechClient />
      </main>
    </div>
  );
}
