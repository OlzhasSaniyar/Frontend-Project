import { useCallback, useEffect, useRef, useState } from 'react';

async function fetchJson(url, signal) {
  const response = await fetch(url, { signal });
  if (!response.ok) {
    const httpError = new Error(`HTTP ${response.status}`);
    httpError.status = response.status;
    throw httpError;
  }
  return response.json();
}

function useFetch(key, fetcher) {
  const [result, setResult] = useState({ key: null, attempt: 0, data: null, error: null });
  const [attempt, setAttempt] = useState(0);
  const fetcherRef = useRef(fetcher);

  useEffect(() => {
    fetcherRef.current = fetcher;
  });

  useEffect(() => {
    if (key === null) return undefined;

    const controller = new AbortController();
    const run = fetcherRef.current ?? ((signal) => fetchJson(key, signal));

    run(controller.signal)
      .then((data) => {
        if (!controller.signal.aborted) setResult({ key, attempt, data, error: null });
      })
      .catch((error) => {
        if (!controller.signal.aborted && error.name !== 'AbortError') setResult({ key, attempt, data: null, error });
      });

    return () => controller.abort();
  }, [key, attempt]);

  const refetch = useCallback(() => setAttempt((n) => n + 1), []);

  const setData = useCallback(
    (update) => setResult((prev) => ({ ...prev, data: typeof update === 'function' ? update(prev.data) : update })),
    []
  );

  const isCurrent = key !== null && result.key === key && result.attempt === attempt;

  return {
    data: isCurrent ? result.data : null,
    loading: key !== null && !isCurrent,
    error: isCurrent ? result.error : null,
    refetch,
    setData,
  };
}

export default useFetch;
