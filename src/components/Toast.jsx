import { useEffect } from "react";

// A short message that hides itself after a few seconds.
// The timer is a side effect, so it lives in useEffect and is cleared on cleanup.
function Toast({ message, onDone }) {
  useEffect(() => {
    if (!message) return;
    const timer = setTimeout(onDone, 2500);
    return () => clearTimeout(timer);
  }, [message, onDone]);

  if (!message) return null;

  return (
    <div className="toast-msg" role="status" aria-live="polite">
      {message}
    </div>
  );
}

export default Toast;
