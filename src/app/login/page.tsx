import { LoginClient } from './_components/login-client';
import { Logo } from '@/components/icons';

export default function LoginPage() {
  return (
    <div className="flex min-h-full flex-col justify-center py-12 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        <div className="flex justify-center">
            <Logo className="h-12 w-auto text-primary" />
        </div>
        <h2 className="font-headline mt-6 text-center text-3xl font-bold tracking-tight text-foreground">
          Sign in to your account
        </h2>
        <p className="mt-2 text-center text-sm text-muted-foreground">
          to continue to Nexus Scribe
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <div className="rounded-lg border bg-card px-4 py-8 text-card-foreground shadow sm:px-10">
          <LoginClient />
        </div>
      </div>
    </div>
  );
}
