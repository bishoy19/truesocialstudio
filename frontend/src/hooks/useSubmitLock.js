import { useCallback, useRef, useState } from "react";

/**
 * Guards write handlers against double submissions across same-frame clicks
 * and async refetch gaps using a synchronous ref lock.
 */
export function useSubmitLock() {
  const lockRef = useRef(false);
  const [busy, setBusy] = useState(false);

  const exclusive = useCallback((handler) => {
    return async (...args) => {
      const maybeEvent = args[0];
      if (maybeEvent && typeof maybeEvent.preventDefault === "function") {
        maybeEvent.preventDefault();
      }
      if (lockRef.current) {
        return undefined;
      }
      lockRef.current = true;
      setBusy(true);
      try {
        return await handler(...args);
      } finally {
        lockRef.current = false;
        setBusy(false);
      }
    };
  }, []);

  return { busy, exclusive };
}
