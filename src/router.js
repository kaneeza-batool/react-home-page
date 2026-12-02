import { useEffect, useState } from "react";

// A tiny hash router: "#/labs/counter" -> "/labs/counter".
// Hash URLs work on any static host and need no extra library.
function readPath() {
  const hash = window.location.hash.replace(/^#/, "");
  return hash.startsWith("/") ? hash : "/";
}

export function useHashPath() {
  const [path, setPath] = useState(readPath);

  // Side effect: listen to the browser, and clean the listener up on unmount
  useEffect(() => {
    const onChange = () => setPath(readPath());
    window.addEventListener("hashchange", onChange);
    return () => window.removeEventListener("hashchange", onChange);
  }, []);

  return path;
}

export function usePageTitle(title) {
  useEffect(() => {
    document.title = title ? `${title} · StudyNest` : "StudyNest";
  }, [title]);
}
