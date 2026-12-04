import { useState, useEffect, ComponentType } from 'react';

interface UseDynamicImportResult<T> {
  Component: ComponentType<T> | null;
  loading: boolean;
  error: Error | null;
}

export function useDynamicImport<T>(
  importFn: () => Promise<{ default: ComponentType<T> }>
): UseDynamicImportResult<T> {
  const [Component, setComponent] = useState<ComponentType<T> | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    let mounted = true;

    importFn()
      .then((module) => {
        if (mounted) {
          setComponent(() => module.default);
          setLoading(false);
        }
      })
      .catch((err) => {
        if (mounted) {
          setError(err);
          setLoading(false);
        }
      });

    return () => {
      mounted = false;
    };
  }, [importFn]);

  return { Component, loading, error };
}