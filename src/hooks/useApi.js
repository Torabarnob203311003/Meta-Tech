import { useState, useEffect, useCallback } from "react";

// Generic hook for calling any async API function.
// Returns { data, status, retry }.
export const useApi = (apiFn, deps = []) => {
  const [data, setData] = useState(null);
  const [status, setStatus] = useState("loading");

  const run = useCallback(async () => {
    setStatus("loading");
    try {
      const result = await apiFn();
      setData(result);
      setStatus("success");
    } catch {
      setStatus("error");
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);

  useEffect(() => {
    run();
  }, [run]);

  return { data, status, retry: run };
};
