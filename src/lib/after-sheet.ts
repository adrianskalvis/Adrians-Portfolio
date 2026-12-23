/* Runs once an open sheet has closed and taken its history entry back. The browser restores the
   scroll position at that moment, so scrolling any earlier would be undone. */
export const afterSheetCloses = (action: () => void) =>
  window.addEventListener("popstate", () => window.requestAnimationFrame(action), { once: true });
