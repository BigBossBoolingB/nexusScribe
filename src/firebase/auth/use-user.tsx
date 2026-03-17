'use client';
import { useEffect, useState } from 'react';
import { onAuthStateChanged, type User as AuthUser } from 'firebase/auth';
import { doc, onSnapshot, type DocumentData } from 'firebase/firestore';
import { useAuth, useFirestore } from '../provider';

export type UserProfile = {
  id: string;
  displayName?: string;
  email?: string;
  photoURL?: string;
  createdAt?: any;
  subscriptionTier?: 'free' | 'creator' | 'pro';
} & DocumentData;

export type AppUser = AuthUser & UserProfile;

export function useUser() {
  const auth = useAuth();
  const firestore = useFirestore();
  const [authUser, setAuthUser] = useState<AuthUser | null>(null);
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribeAuth = onAuthStateChanged(auth, (user) => {
      setAuthUser(user);
      if (!user) {
        setUserProfile(null);
        setLoading(false);
      }
    });

    return () => unsubscribeAuth();
  }, [auth]);

  useEffect(() => {
    if (!authUser || !firestore) {
      if (!authUser) setLoading(false);
      return;
    };
    
    setLoading(true);
    const userDocRef = doc(firestore, 'users', authUser.uid);

    const unsubscribeProfile = onSnapshot(userDocRef, (docSnap) => {
      if (docSnap.exists()) {
        setUserProfile({ id: docSnap.id, ...docSnap.data() } as UserProfile);
      } else {
        // This case will be handled by getOrCreateUserProfile on login
        setUserProfile(null);
      }
      setLoading(false);
    });

    return () => unsubscribeProfile();
  }, [authUser, firestore]);

  const user: AppUser | null = authUser ? {
    ...userProfile,
    ...authUser,
    uid: authUser.uid,
    subscriptionTier: userProfile?.subscriptionTier || 'free'
  } as AppUser : null;

  return { user, loading };
}
