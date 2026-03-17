'use client';

import {
  doc,
  getDoc,
  serverTimestamp,
  setDoc,
  type Firestore,
} from 'firebase/firestore';
import type { User as AuthUser } from 'firebase/auth';
import { errorEmitter } from '@/firebase/error-emitter';
import { FirestorePermissionError } from '@/firebase/errors';

export async function getOrCreateUserProfile(db: Firestore, user: AuthUser) {
    const userDocRef = doc(db, 'users', user.uid);

    try {
        const docSnap = await getDoc(userDocRef);

        if (!docSnap.exists()) {
            const newUserProfile = {
                displayName: user.displayName,
                email: user.email,
                photoURL: user.photoURL,
                createdAt: serverTimestamp(),
                subscriptionTier: 'free',
            };

            await setDoc(userDocRef, newUserProfile).catch((serverError) => {
                 const permissionError = new FirestorePermissionError({
                    path: userDocRef.path,
                    operation: 'create',
                    requestResourceData: newUserProfile,
                });
                errorEmitter.emit('permission-error', permissionError);
            });
        }
        return userDocRef;

    } catch(e) {
        console.error("Error ensuring user profile exists", e);
    }
}
