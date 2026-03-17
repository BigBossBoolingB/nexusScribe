'use server';

import { doc, updateDoc } from 'firebase/firestore';
import { revalidatePath } from 'next/cache';
import { initializeFirebase } from '@/firebase';

export async function updateUserTier(
  userId: string,
  tier: 'free' | 'creator' | 'pro'
): Promise<{ success: boolean; message: string }> {
  if (!userId || !tier) {
    return { success: false, message: 'Invalid input.' };
  }
  
  const { firestore } = initializeFirebase();

  const userDocRef = doc(firestore, 'users', userId);

  try {
    await updateDoc(userDocRef, {
      subscriptionTier: tier,
    });
    // Revalidate paths to update UI that depends on the user's tier
    revalidatePath('/', 'layout');
    return { success: true, message: `Successfully upgraded to ${tier} tier!` };
  } catch (error) {
    console.error('Tier Update Error:', error);
    const errorMessage = error instanceof Error ? error.message : 'An unexpected error occurred.';
    return { success: false, message: `Upgrade failed: ${errorMessage}` };
  }
}
