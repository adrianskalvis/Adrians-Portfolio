let stopCurrent: (() => void) | null = null;

/* Only one film with sound at a time. Starting one stops whichever was running before.
   Returns a function that gives the screen up again. */
export function takeTheScreen(stop: () => void) {
  stopCurrent?.();
  stopCurrent = stop;
  return () => {
    if (stopCurrent === stop) stopCurrent = null;
  };
}
