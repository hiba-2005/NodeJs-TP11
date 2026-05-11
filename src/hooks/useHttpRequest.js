import { useCallback, useEffect, useState } from "react";

function useHttpRequest(url, autoStart = false) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const sendRequest = useCallback(async () => {
    const controller = new AbortController();

    setLoading(true);
    setError("");

    try {
      const response = await fetch(url, {
        signal: controller.signal
      });

      if (!response.ok) {
        throw new Error(`Erreur HTTP : ${response.status}`);
      }

      const result = await response.json();
      setData(result);
    } catch (err) {
      if (err.name !== "AbortError") {
        setError(err.message);
      }
    } finally {
      setLoading(false);
    }

    return () => controller.abort();
  }, [url]);

  useEffect(() => {
    if (autoStart) {
      sendRequest();
    }
  }, [autoStart, sendRequest]);

  return {
    data,
    loading,
    error,
    sendRequest
  };
}

export default useHttpRequest;