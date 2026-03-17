import { DialogueDoctorClient } from './_components/dialogue-doctor-client';
import { MessageSquareQuote } from 'lucide-react';

export default function DialogueDoctorPage() {
  return (
    <div className="container mx-auto max-w-5xl py-8">
      <header className="mb-8 flex items-start gap-4">
        <span className="flex size-12 items-center justify-center rounded-lg bg-primary/10 text-primary">
            <MessageSquareQuote className="size-8" />
        </span>
        <div className="flex-1">
          <h1 className="font-headline text-4xl font-bold">Dialogue Doctor</h1>
          <p className="text-lg text-muted-foreground">
            Analyze your scenes and get AI-powered feedback to make your dialogue sharper, more character-driven, and impactful.
          </p>
        </div>
      </header>
      <main>
        <DialogueDoctorClient />
      </main>
    </div>
  );
}
