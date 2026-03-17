'use client';

import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  serverTimestamp,
  updateDoc,
  type Firestore,
} from 'firebase/firestore';
import { errorEmitter } from '@/firebase/error-emitter';
import { FirestorePermissionError } from '@/firebase/errors';

export type UserDocument = {
    id?: string;
    userId: string;
    title: string;
    content: string;
    wordCountGoal?: number;
    createdAt?: any;
    updatedAt?: any;
}

export function createDocument(db: Firestore, userId: string, data: { title: string, wordCountGoal?: number }) {
  const collectionRef = collection(db, 'users', userId, 'documents');
  const dataToSave = {
    ...data,
    content: '',
    userId,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  };

  // The function will return the promise so we can get the new doc id
  return addDoc(collectionRef, dataToSave).catch(async (serverError) => {
    const permissionError = new FirestorePermissionError({
      path: collectionRef.path,
      operation: 'create',
      requestResourceData: dataToSave,
    });
    errorEmitter.emit('permission-error', permissionError);
    throw permissionError; // Re-throw to be caught by the component
  });
}

export function updateDocumentContent(db: Firestore, userId: string, docId: string, content: string) {
    const docRef = doc(db, 'users', userId, 'documents', docId);
    const dataToSave = {
        content,
        updatedAt: serverTimestamp(),
    };
    updateDoc(docRef, dataToSave).catch(async (serverError) => {
        const permissionError = new FirestorePermissionError({
            path: docRef.path,
            operation: 'update',
            requestResourceData: dataToSave,
        });
        errorEmitter.emit('permission-error', permissionError);
    });
}

export function updateDocumentGoal(db: Firestore, userId: string, docId: string, wordCountGoal: number) {
    const docRef = doc(db, 'users', userId, 'documents', docId);
    const dataToSave = {
        wordCountGoal,
        updatedAt: serverTimestamp(),
    };
    updateDoc(docRef, dataToSave).catch(async (serverError) => {
        const permissionError = new FirestorePermissionError({
            path: docRef.path,
            operation: 'update',
            requestResourceData: dataToSave,
        });
        errorEmitter.emit('permission-error', permissionError);
    });
}

export function deleteDocument(db: Firestore, userId: string, docId: string) {
    const docRef = doc(db, 'users', userId, 'documents', docId);
    deleteDoc(docRef).catch(async (serverError) => {
        const permissionError = new FirestorePermissionError({
            path: docRef.path,
            operation: 'delete',
        });
        errorEmitter.emit('permission-error', permissionError);
    });
}
