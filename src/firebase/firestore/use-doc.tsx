'use client';
import { useState, useEffect, useMemo } from 'react';
import type {
  DocumentReference,
  DocumentSnapshot,
  DocumentData,
  FirestoreError,
} from 'firebase/firestore';
import { onSnapshot } from 'firebase/firestore';
import { errorEmitter } from '../error-emitter';
import { FirestorePermissionError, type SecurityRuleContext } from '../errors';

export function useDoc<T = DocumentData>(ref: DocumentReference<T> | null) {
  const [snapshot, setSnapshot] = useState<DocumentSnapshot<T> | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<FirestoreError | null>(null);

  const memoizedRef = useMemo(() => ref, [ref]);

  useEffect(() => {
    if (!memoizedRef) {
      setSnapshot(null);
      setLoading(false);
      return;
    }
    setLoading(true);
    const unsubscribe = onSnapshot(
      memoizedRef,
      (snap) => {
        setSnapshot(snap);
        setLoading(false);
        setError(null);
      },
      async (err) => {
        setError(err);
        setLoading(false);

        const permissionError = new FirestorePermissionError({
          path: memoizedRef.path,
          operation: 'get',
        } satisfies SecurityRuleContext);
        errorEmitter.emit('permission-error', permissionError);
      }
    );

    return () => unsubscribe();
  }, [memoizedRef]);

  const data = useMemo(
    () => (snapshot?.exists() ? { ...snapshot.data(), id: snapshot.id } : null),
    [snapshot]
  );

  return { data, loading, error, snapshot };
}
