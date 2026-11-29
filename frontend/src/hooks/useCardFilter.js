import { useCallback, useState } from "react";

/**
 * Reusable card/category filter hook owning string|null selection state.
 * Re-clicking the active key clears the selection; null means no filter active.
 */
export function useCardFilter(initialKey = null) {
  const [selected, setSelected] = useState(initialKey);

  const isSelected = useCallback(
    (key) => selected !== null && selected === String(key),
    [selected],
  );

  const toggle = useCallback((key) => {
    const normalized = String(key);
    setSelected((prev) => (prev === normalized ? null : normalized));
  }, []);

  const select = useCallback((key) => {
    setSelected(key === null ? null : String(key));
  }, []);

  const clear = useCallback(() => {
    setSelected(null);
  }, []);

  const matches = useCallback(
    (key) => selected === null || selected === String(key),
    [selected],
  );

  return { selected, isSelected, toggle, select, clear, matches };
}
