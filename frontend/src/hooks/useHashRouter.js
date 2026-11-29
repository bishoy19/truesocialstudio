import { useEffect, useState } from "react";

function readHashRoute() {
  return window.location.hash.slice(1) || "/";
}

/**
 * Tracks hash-based routes (#/...) and scrolls to top on navigation.
 */
export function useHashRouter() {
  const [route, setRoute] = useState(readHashRoute);

  useEffect(() => {
    function handleHashChange() {
      if (window.location.hash && !window.location.hash.startsWith("#/")) {
        return;
      }
      setRoute(readHashRoute());
      window.scrollTo(0, 0);
    }

    window.addEventListener("hashchange", handleHashChange);
    return () => window.removeEventListener("hashchange", handleHashChange);
  }, []);

  const [path, query = ""] = route.split("?");
  return { route, path, query };
}
