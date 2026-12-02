import { useCallback, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';

function useUrlFilters(defaults) {
  const [searchParams, setSearchParams] = useSearchParams();

  const values = useMemo(
    () => Object.fromEntries(Object.entries(defaults).map(([key, fallback]) => [key, searchParams.get(key) ?? fallback])),
    [searchParams, defaults]
  );

  const update = useCallback(
    (patch, replace = false) => {
      setSearchParams(
        (prev) => {
          const next = new URLSearchParams(prev);
          Object.entries(patch).forEach(([key, value]) => {
            const text = value === null || value === undefined ? '' : String(value);
            if (text === '' || text === String(defaults[key])) next.delete(key);
            else next.set(key, text);
          });
          return next;
        },
        { replace }
      );
    },
    [setSearchParams, defaults]
  );

  const reset = useCallback(() => setSearchParams({}), [setSearchParams]);

  const hasActive = Object.keys(defaults).some((key) => searchParams.has(key));

  return { values, update, reset, hasActive };
}

export default useUrlFilters;
