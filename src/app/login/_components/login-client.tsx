'use client';

import { useAuth, useFirestore } from '@/firebase';
import { GoogleAuthProvider, signInWithPopup } from 'firebase/auth';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { useRouter } from 'next/navigation';
import { getOrCreateUserProfile } from '@/lib/services/user';

export function LoginClient() {
  const auth = useAuth();
  const firestore = useFirestore();
  const router = useRouter();
  const { toast } = useToast();

  const handleGoogleSignIn = async () => {
    if (!auth || !firestore) return;
    const provider = new GoogleAuthProvider();
    try {
      const result = await signInWithPopup(auth, provider);
      await getOrCreateUserProfile(firestore, result.user);
      router.push('/');
      toast({
        title: 'Success',
        description: "You've successfully signed in.",
      });
    } catch (error: any) {
      console.error('Google Sign-In Error:', error);
      toast({
        variant: 'destructive',
        title: 'Authentication Failed',
        description: error.message || 'An unexpected error occurred during sign-in.',
      });
    }
  };

  return (
    <div className="flex flex-col space-y-4">
      <Button onClick={handleGoogleSignIn} variant="outline" className="w-full">
        <svg className="mr-2 h-4 w-4" aria-hidden="true" focusable="false" data-prefix="fab" data-icon="google" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 488 512">
          <path fill="currentColor" d="M488 261.8C488 403.3 381.5 512 244 512 111.8 512 0 400.2 0 261.8 0 123.8 111.8 12.8 244 12.8c70.3 0 129.8 27.8 174.4 72.4l-69.3 69.3c-23-21.6-54-34.9-88.7-34.9-69.2 0-125.8 56.4-125.8 125.8s56.6 125.8 125.8 125.8c76.3 0 115.4-48.4 121.2-72.6H244v-91.2h238.1c2.6 14.7 3.9 29.8 3.9 45.9z"></path>
        </svg>
        Sign in with Google
      </Button>
    </div>
  );
}
