let locks = 0;
let previousOverflow = "";
let previousGutter = "";

/* Holds the page still while a dialog is open and returns the release function. Dialogs can
   stack (a photo over a story) and close in any order, so the page is released with the last. */
export function lockScroll() {
  const { style } = document.documentElement;
  if (locks === 0) {
    previousOverflow = style.overflow;
    previousGutter = style.scrollbarGutter;
    // Keep the page width stable when the scrollbar goes away.
    style.scrollbarGutter = "stable";
    style.overflow = "hidden";
  }
  locks += 1;

  return () => {
    locks -= 1;
    if (locks > 0) return;
    style.overflow = previousOverflow;
    style.scrollbarGutter = previousGutter;
  };
}
