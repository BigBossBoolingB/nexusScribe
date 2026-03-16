'use client';
import { useState, useEffect } from 'react';
import type {
  Query,
  QuerySnapshot,
  DocumentData,
  FirestoreError,
} from 'firebase/firestore';
import { onSnapshot } from 'firebase/firestore';
import { useMemo } from 'react';
import { errorEmitter } from '../error-emitter';
import { FirestorePermissionError, type SecurityRuleContext } from '../errors';

export function useCollection<T = DocumentData>(query: Query<T> | null) {
  const [snapshot, setSnapshot] = useState<QuerySnapshot<T> | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<FirestoreError | null>(null);

  const memoizedQuery = useMemo(() => query, [query]);

  useEffect(() => {
    if (!memoizedQuery) {
      setSnapshot(null);
      setLoading(false);
      return;
    }

    setLoading(true);
    const unsubscribe = onSnapshot(
      memoizedQuery,
      (snap) => {
        setSnapshot(snap);
        setLoading(false);
        setError(null);
      },
      async (err) => {
        setError(err);
        setLoading(false);

        const permissionError = new FirestorePermissionError({
          path: (memoizedQuery as any)._query.path.segments.join('/'),
          operation: 'list',
        } satisfies SecurityRuleContext);

        errorEmitter.emit('permission-error', permissionError);
      }
    );

    return () => unsubscribe();
  }, [memoizedQuery]);

  const data = useMemo(
    () => snapshot?.docs.map((doc) => ({ ...doc.data(), id: doc.id })) || [],
    [snapshot]
  );

  return { data, loading, error, snapshot };
}
