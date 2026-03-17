'use client';

import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  serverTimestamp,
  type Firestore,
} from 'firebase/firestore';
import { errorEmitter } from '@/firebase/error-emitter';
import { FirestorePermissionError } from '@/firebase/errors';
import type { CharacterForgeCreationInput, CharacterForgeCreationOutput } from '@/ai/flows/character-forge-creation';

type GeneratedContent = {
    sourceTool: 'CharacterForge';
    input: CharacterForgeCreationInput;
    output: CharacterForgeCreationOutput;
};

export function saveGeneratedContent(db: Firestore, userId: string, content: GeneratedContent) {
  const collectionRef = collection(db, 'users', userId, 'generatedContent');
  const dataToSave = {
    ...content,
    userId,
    createdAt: serverTimestamp(),
    isRecycled: false,
  };

  addDoc(collectionRef, dataToSave).catch(async (serverError) => {
    const permissionError = new FirestorePermissionError({
      path: collectionRef.path,
      operation: 'create',
      requestResourceData: dataToSave,
    });
    errorEmitter.emit('permission-error', permissionError);
  });
}

export function deleteGeneratedContent(db: Firestore, userId: string, contentId: string) {
    const docRef = doc(db, 'users', userId, 'generatedContent', contentId);

    deleteDoc(docRef).catch(async (serverError) => {
        const permissionError = new FirestorePermissionError({
            path: docRef.path,
            operation: 'delete',
        });
        errorEmitter.emit('permission-error', permissionError);
    });
}
